import { useCallback, useEffect, useMemo, useState } from 'react'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || '/emp'
const EMPTY_FORM = { id: '', name: '', position: '', address: '' }

async function request(path = '', options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  })
  const text = await response.text()
  let result

  try {
    result = text ? JSON.parse(text) : null
  } catch {
    result = text
  }

  if (!response.ok) {
    const error = new Error(
      typeof result === 'object' && result?.message
        ? result.message
        : `Request failed (${response.status})`,
    )
    error.status = response.status
    throw error
  }

  return result
}

async function fetchEmployees() {
  try {
    const data = await request()
    return Array.isArray(data) ? data : []
  } catch (error) {
    if (error.status === 404 && error.message === 'Record not found') return []
    throw error
  }
}

function App() {
  const [employees, setEmployees] = useState([])
  const [form, setForm] = useState(EMPTY_FORM)
  const [editingId, setEditingId] = useState(null)
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const loadEmployees = useCallback(async () => {
    try {
      setEmployees(await fetchEmployees())
    } catch (loadError) {
      setError(loadError.message || 'Unable to load employees.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let active = true
    fetchEmployees()
      .then((data) => {
        if (active) setEmployees(data)
      })
      .catch((loadError) => {
        if (active) setError(loadError.message || 'Unable to load employees.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  async function refreshEmployees() {
    setError('')
    setLoading(true)
    await loadEmployees()
  }

  const visibleEmployees = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) return employees

    return employees.filter((employee) =>
      [employee._id, employee.name, employee.position, employee.address]
        .some((value) => String(value ?? '').toLowerCase().includes(query)),
    )
  }, [employees, search])

  function updateField(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  function startEditing(employee) {
    setEditingId(employee._id)
    setForm({
      id: String(employee._id),
      name: employee.name || '',
      position: employee.position || '',
      address: employee.address || '',
    })
    setError('')
    setNotice('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function resetForm() {
    setEditingId(null)
    setForm(EMPTY_FORM)
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setNotice('')

    const employeeId = Number(form.id)
    if (!editingId && (!Number.isInteger(employeeId) || employeeId < 0 || employeeId > 1000)) {
      setError('Employee ID must be a whole number between 0 and 1000.')
      return
    }

    if (form.name.trim().length < 3) {
      setError('Name must be at least 3 characters.')
      return
    }

    setSaving(true)
    try {
      if (editingId !== null) {
        const result = await request(`/${editingId}`, {
          method: 'PUT',
          body: JSON.stringify({
            name: form.name.trim(),
            position: form.position.trim(),
            address: form.address.trim(),
          }),
        })
        setEmployees((current) =>
          current.map((employee) => employee._id === editingId
            ? (result.employee || { ...employee, ...form })
            : employee),
        )
        setNotice(result.message || 'Employee updated successfully.')
      } else {
        const result = await request('', {
          method: 'POST',
          body: JSON.stringify({
            _id: employeeId,
            name: form.name.trim(),
            position: form.position.trim(),
            address: form.address.trim(),
          }),
        })
        const createdEmployee = result.newEmp
        if (createdEmployee) {
          setEmployees((current) => [...current, createdEmployee])
        } else {
          await loadEmployees()
        }
        setNotice(result.message || 'Employee added successfully.')
      }
      resetForm()
    } catch (saveError) {
      setError(saveError.message || 'Unable to save employee.')
    } finally {
      setSaving(false)
    }
  }

  async function deleteEmployee(employee) {
    if (!window.confirm(`Delete ${employee.name || `employee #${employee._id}`}?`)) return

    setError('')
    setNotice('')
    try {
      const result = await request(`/${employee._id}`, { method: 'DELETE' })
      setEmployees((current) => current.filter((item) => item._id !== employee._id))
      if (editingId === employee._id) resetForm()
      setNotice(result.message || 'Employee deleted successfully.')
    } catch (deleteError) {
      setError(deleteError.message || 'Unable to delete employee.')
    }
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="PeopleDesk home">
          <span className="brand-mark">P</span>
          <span>PeopleDesk</span>
        </a>
        <span className="api-indicator"><span /> Employee directory</span>
      </header>

      <section className="page-heading">
        <div>
          <p className="eyebrow">WORKSPACE</p>
          <h1>Employee directory</h1>
          <p className="subheading">Manage your team, all in one place.</p>
        </div>
        <div className="team-count">
          <span className="count-icon" aria-hidden="true">♧</span>
          <span><strong>{employees.length}</strong><small>TEAM MEMBERS</small></span>
        </div>
      </section>

      {error && (
        <div className="feedback feedback-error" role="alert">
          <span>{error}</span>
          <button type="button" className="feedback-action" onClick={refreshEmployees}>Retry</button>
        </div>
      )}
      {notice && <div className="feedback feedback-success" role="status">{notice}</div>}

      <div className="workspace">
        <section className="panel form-panel">
          <div className="panel-heading">
            <div className="heading-icon" aria-hidden="true">{editingId !== null ? '✎' : '+'}</div>
            <div>
              <h2>{editingId !== null ? 'Edit employee' : 'Add an employee'}</h2>
              <p>{editingId !== null ? 'Update team member details.' : 'Add someone new to your team.'}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <label htmlFor="employee-id">Employee ID</label>
            <input
              id="employee-id"
              name="id"
              type="number"
              min="0"
              max="1000"
              step="1"
              placeholder="e.g. 101"
              value={form.id}
              onChange={updateField}
              disabled={editingId !== null}
              required
            />
            <label htmlFor="employee-name">Full name</label>
            <input
              id="employee-name"
              name="name"
              type="text"
              minLength="3"
              maxLength="50"
              placeholder="e.g. Alex Morgan"
              value={form.name}
              onChange={updateField}
              required
            />
            <label htmlFor="employee-position">Position</label>
            <input
              id="employee-position"
              name="position"
              type="text"
              placeholder="e.g. Product Designer"
              value={form.position}
              onChange={updateField}
            />
            <label htmlFor="employee-address">Address</label>
            <textarea
              id="employee-address"
              name="address"
              rows="3"
              placeholder="City, country"
              value={form.address}
              onChange={updateField}
            />
            <div className="form-actions">
              <button className="primary-button" type="submit" disabled={saving}>
                {saving ? 'Saving…' : editingId !== null ? 'Save changes' : 'Add employee'}
                {!saving && <span aria-hidden="true">→</span>}
              </button>
              {editingId !== null && (
                <button className="text-button" type="button" onClick={resetForm}>Cancel</button>
              )}
            </div>
          </form>
        </section>

        <section className="panel directory-panel">
          <div className="directory-heading">
            <div>
              <h2>Your team</h2>
              <p>A list of everyone in your organization.</p>
            </div>
            <button className="refresh-button" type="button" onClick={refreshEmployees} disabled={loading} aria-label="Refresh employees">
              ↻
            </button>
          </div>
          <div className="directory-toolbar">
            <label className="search-box" htmlFor="employee-search">
              <span aria-hidden="true">⌕</span>
              <input
                id="employee-search"
                type="search"
                placeholder="Search employees..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>
            <span className="result-count">{visibleEmployees.length} {visibleEmployees.length === 1 ? 'person' : 'people'}</span>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>EMPLOYEE</th>
                  <th>POSITION</th>
                  <th>ADDRESS</th>
                  <th><span className="visually-hidden">Actions</span></th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td className="table-message" colSpan="4">Loading employees…</td></tr>
                ) : visibleEmployees.length === 0 ? (
                  <tr>
                    <td className="table-message" colSpan="4">
                      {search ? 'No employees match your search.' : 'No employees yet. Add your first team member.'}
                    </td>
                  </tr>
                ) : visibleEmployees.map((employee) => (
                  <tr key={employee._id}>
                    <td>
                      <div className="employee-cell">
                        <span className="avatar">{(employee.name || '?').trim().charAt(0).toUpperCase()}</span>
                        <span className="employee-name">
                          <strong>{employee.name || 'Unnamed employee'}</strong>
                          <small>ID #{employee._id}</small>
                        </span>
                      </div>
                    </td>
                    <td><span className="position-label">{employee.position || '—'}</span></td>
                    <td className="address-cell">{employee.address || '—'}</td>
                    <td>
                      <div className="row-actions">
                        <button type="button" onClick={() => startEditing(employee)} aria-label={`Edit ${employee.name}`}>Edit</button>
                        <button className="delete-action" type="button" onClick={() => deleteEmployee(employee)} aria-label={`Delete ${employee.name}`}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="directory-footer">
            <span>Showing {visibleEmployees.length} of {employees.length} employees</span>
            <span className="footer-dot"><span /> Synced with your directory</span>
          </div>
        </section>
      </div>
      <footer className="app-footer">PEOPLEDESK <span>·</span> A LITTLE MORE ORGANIZED.</footer>
    </main>
  )
}

export default App

// import { useState } from "react";
// import './App.css'
// const handleSubmit = (e) => {
//   e.preventDefault();
// };

// const updateField = (e) => {
//   const { name, value } = e.target;
//   setForm((current) => ({ ...current, [name]: value }));
// };
// function App() {
//   const [form, setForm] = useState([]);

//   return (
//     <div>
//       <h1>Employee Registration</h1>
//       <form onSubmit={handleSubmit}>
//         <label id= "emp" htmlFor="emp-id">Employee ID</label>
//         <input
//           id="emp-id"
//           name="id"
//           type="number"
//           min="0"
//           max="1000"
//           step={1}
//           placeholder="example: 101"
//           value={form.id}
//           onChange={updateField}
//           required
//         />
//         <br /> <br />
//         <label htmlFor="emp-name">Full Name</label>
//         <input
//           id="emp-name"
//           name="name"
//           type="text"
//           minLength={3}
//           maxLength={50}
//           placeholder="e.g. Alex Morgan"
//           value={form.name}
//           onChange={updateField}
//           required
//         />
//         <br /> <br />
//         <label htmlFor="emp-pos">Position</label>
//         <input
//           type="text"
//           name="position"
//           placeholder="e.g. Product Designer"
//           value={form.position}
//           onChange={updateField}
//         />
//         <br /> <br />
//         <label htmlFor="emp-address">Address</label>
//         <textarea
//           name="address"
//           id="emp-address"
//           rows="3"
//           placeholder="city, country"
//           value={form.address}
//           onChange={updateField}
//         ></textarea>
//         <div></div>
//       </form>
//     </div>
//   );
// }

// export default App;
