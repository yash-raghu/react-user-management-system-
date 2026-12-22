import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './App.css'
import { apiFetch } from './api'
import UserList from './components/UserList'
import SearchFilter from './components/SearchFilter'
import UserForm from './components/UserForm'
import Pagination from './components/Pagination'
function App() {
  const navigate = useNavigate()
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [companyFilter, setCompanyFilter] = useState('All')
  const [currentPage, setCurrentPage] = useState(1)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
  })

  const [editingUserId, setEditingUserId] = useState(null)

  const usersPerPage = 3

  useEffect(() => {
  apiFetch('/api/users')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch users')
        }

        return response.json()
      })
      .then((data) => {
        setUsers(data)
      })
      .catch((error) => {
        setError(error.message)
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  const filteredUsers = users.filter((user) => {
    const searchText = search.toLowerCase()

    const matchesSearch =
      user.name.toLowerCase().includes(searchText) ||
      user.email.toLowerCase().includes(searchText)

    const matchesCompany =
      companyFilter === 'All' || user.company.name === companyFilter

    return matchesSearch && matchesCompany
  })

  const totalPages = Math.ceil(filteredUsers.length / usersPerPage)

  const startIndex = (currentPage - 1) * usersPerPage

  const currentUsers = filteredUsers.slice(
    startIndex,
    startIndex + usersPerPage
  )

  const companies = [
    'All',
    ...new Set(users.map((user) => user.company.name)),
  ]

  const handleSearchChange = (event) => {
    setSearch(event.target.value)
    setCurrentPage(1)
  }
  const handleFilterChange = (event) => {
    setCompanyFilter(event.target.value)
    setCurrentPage(1)
  }

  const handleInputChange = (event) => {
    const { name, value } = event.target

    setFormData({
      ...formData,
      [name]: value,
    })
  }

  const handleSubmit = async (event) => {
  event.preventDefault()

  if (!formData.name || !formData.email || !formData.company) {
    alert('Please fill all fields')
    return
  }

  try {
    if (editingUserId) {
      const response = await apiFetch(
        `/api/users/${editingUserId}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            company: formData.company,
          }),
        }
      )

      if (!response.ok) {
        throw new Error('Failed to update user')
      }

      const updatedUser = await response.json()

      setUsers(
        users.map((user) =>
          user.id === editingUserId
            ? {
                ...user,
                ...updatedUser,
                company: {
                  name: updatedUser.company,
                },
              }
            : user
        )
      )

      setEditingUserId(null)
    } else {
      const response = await apiFetch(
        '/api/users',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            company: formData.company,
          }),
        }
      )

      if (!response.ok) {
        throw new Error('Failed to create user')
      }

      const newUser = await response.json()

      const formattedUser = {
        ...newUser,
        company: {
          name: newUser.company,
        },
      }

      setUsers([...users, formattedUser])
    }

    setFormData({
      name: '',
      email: '',
      company: '',
    })

    setCurrentPage(1)
  } catch (error) {
    alert(error.message)
  }
}
  const handleEdit = (user) => {
    setEditingUserId(user.id)

    setFormData({
      name: user.name,
      email: user.email,
      company: user.company.name,
    })
  }

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this user?'
    )

    if (!confirmed) {
      return
    }

    try {
      const response = await apiFetch(
        `/api/users/${id}`,
        {
          method: 'DELETE',
        }
      )

      if (!response.ok) {
        throw new Error('Failed to delete user')
      }

      setUsers(users.filter((user) => user.id !== id))
    } catch (error) {
      alert(error.message)
    }
  }

  const handleCancelEdit = () => {
    setEditingUserId(null)

    setFormData({
      name: '',
      email: '',
      company: '',
    })
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('currentUser')
    navigate('/login')
  }

return (
  <  div className="app">
    <div className="header">
      <h1>User Management Dashboard</h1>
      <p>Manage your users securely with React, Express, MySQL, and JWT.</p>
      <button type="button" className="logout" onClick={handleLogout}>
        Log out
      </button>
    </div>
<UserForm
  formData={formData}
  editingUserId={editingUserId}
  onInputChange={handleInputChange}
  onSubmit={handleSubmit}
  onCancel={handleCancelEdit}
/>
    
     <SearchFilter
  search={search}
  companyFilter={companyFilter}
  companies={companies}
  onSearchChange={handleSearchChange}
  onFilterChange={handleFilterChange}
/>

   <p>
  Showing {currentUsers.length} of {filteredUsers.length} matching users
</p>

{error ? (
  <div className="empty">
    <p>{error}</p>
  </div>
 ) : loading ? (
  <div className="user-list">
    {[1, 2, 3].map((item) => (
      <div className="skeleton-card" key={item}>
        <div className="skeleton skeleton-title"></div>
        <div className="skeleton skeleton-text"></div>
        <div className="skeleton skeleton-text"></div>
        <div className="skeleton skeleton-button"></div>
      </div>
    ))}
  </div>
): currentUsers.length === 0 ? (
  <div className="empty">
    <p>No users found.</p>
  </div>
) : (
  <UserList
    users={currentUsers}
    onEdit={handleEdit}
    onDelete={handleDelete}
  />
)}
{totalPages > 1 && (
  <Pagination
    currentPage={currentPage}
    totalPages={totalPages}
    onPrevious={() => setCurrentPage(currentPage - 1)}
    onNext={() => setCurrentPage(currentPage + 1)}
  />
)}
  </div>
)
}

export default App

