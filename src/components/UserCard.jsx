import './UserCard.css'

function UserCard({ user, onEdit, onDelete }) {
  return (
    <div className="user-card">
      <h3>{user.name}</h3>

      <p>
        <strong>Email:</strong> {user.email}
      </p>

      <p>
        <strong>Company:</strong> {user.company.name}
      </p>

      <div className="card-actions">
        <button
          type="button"
          onClick={() => onEdit(user)}
        >
          Edit
        </button>

        <button
          type="button"
          className="delete"
          onClick={() => onDelete(user.id)}
        >
          Delete
        </button>
      </div>
    </div>
  )
}

export default UserCard

