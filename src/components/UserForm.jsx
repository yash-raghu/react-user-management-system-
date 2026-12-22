import './UserForm.css'

function UserForm({
  formData,
  editingUserId,
  onInputChange,
  onSubmit,
  onCancel,
}) {
  return (
    <div className="form-card">
      <h2>{editingUserId ? 'Edit User' : 'Add User'}</h2>

      <form onSubmit={onSubmit}>
        <div className="form-grid">
          <input
            name="name"
            type="text"
            placeholder="Name"
            value={formData.name}
            onChange={onInputChange}
          />

          <input
            name="email"
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={onInputChange}
          />

          <input
            name="company"
            type="text"
            placeholder="Company"
            value={formData.company}
            onChange={onInputChange}
          />
        </div>

        <div className="actions">
          <button type="submit">
            {editingUserId ? 'Update User' : 'Add User'}
          </button>

          {editingUserId && (
            <button
              type="button"
              className="cancel"
              onClick={onCancel}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  )
}

export default UserForm

