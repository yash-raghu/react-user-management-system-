require('dotenv').config()

const express = require('express')
const mysql = require('mysql2')
const cors = require('cors')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const app = express()
const PORT = process.env.PORT || 5000
const JWT_SECRET = process.env.JWT_SECRET

if (!JWT_SECRET) {
  throw new Error('JWT_SECRET is missing. Add it to backend/.env before starting the server.')
}

app.use(cors())
app.use(express.json())

// A pool reuses database connections instead of opening one connection per request.
const db = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
})

const query = (sql, values = []) =>
  new Promise((resolve, reject) => {
    db.query(sql, values, (error, results) => {
      if (error) return reject(error)
      resolve(results)
    })
  })

// Checks the token sent by React in: Authorization: Bearer <token>
function authenticateToken(req, res, next) {
  const authorization = req.headers.authorization
  const token = authorization && authorization.split(' ')[1]

  if (!token) return res.status(401).json({ error: 'Login required' })

  jwt.verify(token, JWT_SECRET, (error, user) => {
    if (error) return res.status(403).json({ error: 'Your session has expired. Please log in again.' })
    req.user = user
    next()
  })
}

const makeUserResponse = (user) => ({ id: user.id, email: user.email })

// Creates a login account. Passwords are hashed; they are never stored as plain text.
app.post('/api/auth/register', async (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' })
  }
  if (password.length < 8) {
    return res.status(400).json({ error: 'Password must be at least 8 characters long' })
  }

  try {
    const existingUsers = await query('SELECT id FROM auth_users WHERE email = ?', [email])
    if (existingUsers.length) return res.status(409).json({ error: 'An account with this email already exists' })

    const passwordHash = await bcrypt.hash(password, 12)
    const result = await query(
      'INSERT INTO auth_users (email, password_hash) VALUES (?, ?)',
      [email, passwordHash]
    )
    const user = { id: result.insertId, email }
    const token = jwt.sign(user, JWT_SECRET, { expiresIn: '1h' })

    res.status(201).json({ token, user })
  } catch (error) {
    console.error('Registration failed:', error.message)
    res.status(500).json({ error: 'Could not create account' })
  }
})

// Verifies email + password and creates a signed JWT session token.
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body
  if (!email || !password) return res.status(400).json({ error: 'Email and password are required' })

  try {
    const users = await query('SELECT * FROM auth_users WHERE email = ?', [email])
    const user = users[0]
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({ error: 'Incorrect email or password' })
    }

    const safeUser = makeUserResponse(user)
    const token = jwt.sign(safeUser, JWT_SECRET, { expiresIn: '1h' })
    res.json({ token, user: safeUser })
  } catch (error) {
    console.error('Login failed:', error.message)
    res.status(500).json({ error: 'Could not log in' })
  }
})

// Every dashboard API below this line requires a valid JWT.
app.use('/api/users', authenticateToken)

app.get('/api/users', async (req, res) => {
  try {
    const results = await query('SELECT * FROM users')
    res.json(results.map((user) => ({ ...user, company: { name: user.company } })))
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch users' })
  }
})

app.post('/api/users', async (req, res) => {
  const { name, email, company } = req.body
  if (!name || !email || !company) return res.status(400).json({ error: 'Name, email, and company are required' })

  try {
    const result = await query('INSERT INTO users (name, email, company) VALUES (?, ?, ?)', [name, email, company])
    res.status(201).json({ id: result.insertId, name, email, company })
  } catch (error) {
    res.status(500).json({ error: 'Failed to create user' })
  }
})

app.put('/api/users/:id', async (req, res) => {
  const { name, email, company } = req.body
  if (!name || !email || !company) return res.status(400).json({ error: 'Name, email, and company are required' })

  try {
    const result = await query('UPDATE users SET name = ?, email = ?, company = ? WHERE id = ?', [name, email, company, req.params.id])
    if (!result.affectedRows) return res.status(404).json({ error: 'User not found' })
    res.json({ id: Number(req.params.id), name, email, company })
  } catch (error) {
    res.status(500).json({ error: 'Failed to update user' })
  }
})

app.delete('/api/users/:id', async (req, res) => {
  try {
    const result = await query('DELETE FROM users WHERE id = ?', [req.params.id])
    if (!result.affectedRows) return res.status(404).json({ error: 'User not found' })
    res.json({ message: 'User deleted successfully' })
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete user' })
  }
})

app.listen(PORT, () => console.log(`Server is running on http://localhost:${PORT}`))

