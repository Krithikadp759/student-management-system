import { useEffect, useMemo, useState } from 'react'
import axios from 'axios'

const API = 'http://localhost:8080/api/students'
const emptyForm = { name: '', email: '', course: '', year: 1 }

export default function App() {
  const [students, setStudents] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  async function loadStudents(query = search) {
    setLoading(true); setError('')
    try {
      const response = await axios.get(API, { params: query ? { search: query } : {} })
      setStudents(response.data)
    } catch {
      setError('Could not connect to the API. Check that Spring Boot and MySQL are running.')
    } finally { setLoading(false) }
  }

  useEffect(() => { loadStudents('') }, [])
  useEffect(() => {
    const timer = setTimeout(() => loadStudents(search), 300)
    return () => clearTimeout(timer)
  }, [search])

  const stats = useMemo(() => ({
    total: students.length,
    courses: new Set(students.map(s => s.course)).size
  }), [students])

  function updateField(e) {
    const { name, value } = e.target
    setForm(current => ({ ...current, [name]: name === 'year' ? Number(value) : value }))
  }

  async function handleSubmit(e) {
    e.preventDefault(); setError(''); setNotice('')
    try {
      if (editingId) {
        await axios.put(`${API}/${editingId}`, form)
        setNotice('Student details updated successfully.')
      } else {
        await axios.post(API, form)
        setNotice('Student added successfully.')
      }
      setForm(emptyForm); setEditingId(null); await loadStudents(search)
    } catch (err) {
      setError(err.response?.data?.detail || err.response?.data?.message || 'Save failed. Check the details and try again.')
    }
  }

  function editStudent(student) {
    setEditingId(student.id)
    setForm({ name: student.name, email: student.email, course: student.course, year: student.year })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function deleteStudent(id) {
    if (!window.confirm('Are you sure you want to delete this student?')) return
    try {
      await axios.delete(`${API}/${id}`)
      setNotice('Student deleted.')
      await loadStudents(search)
    } catch { setError('Could not delete this student.') }
  }

  function cancelEdit() { setEditingId(null); setForm(emptyForm) }

  return <main className="shell">
    <header className="topbar">
      <a className="brand" href="#"><span className="brand-icon">S</span> Student<span>Hub</span></a>
      <span className="top-label">STUDENT ADMINISTRATION</span>
    </header>

    <section className="hero">
      <div><p className="eyebrow">OVERVIEW</p><h1>Manage your students.</h1>
      <p className="subtitle">A simple place to organize student records, courses and details.</p></div>
      <div className="hero-mark">✦</div>
    </section>

    <section className="stats">
      <article className="stat-card"><span className="stat-icon purple">♧</span><div><p>Total students</p><strong>{stats.total}</strong></div></article>
      <article className="stat-card"><span className="stat-icon orange">▤</span><div><p>Courses represented</p><strong>{stats.courses}</strong></div></article>
    </section>

    {notice && <div className="notice">{notice}<button onClick={() => setNotice('')}>×</button></div>}
    {error && <div className="error">{error}</div>}

    <section className="content-grid">
      <section className="panel form-panel">
        <div className="panel-heading"><div><p className="eyebrow">{editingId ? 'EDIT RECORD' : 'NEW RECORD'}</p><h2>{editingId ? 'Update student' : 'Add a student'}</h2></div><span className="heading-symbol">＋</span></div>
        <form onSubmit={handleSubmit}>
          <label>Full name<input name="name" value={form.name} onChange={updateField} placeholder="e.g. Aisha Sharma" required /></label>
          <label>Email address<input type="email" name="email" value={form.email} onChange={updateField} placeholder="name@example.com" required /></label>
          <label>Course<input name="course" value={form.course} onChange={updateField} placeholder="e.g. Computer Science" required /></label>
          <label>Study year<select name="year" value={form.year} onChange={updateField}>{[1,2,3,4,5,6].map(n => <option key={n} value={n}>Year {n}</option>)}</select></label>
          <button className="primary-btn" type="submit">{editingId ? 'Save changes' : 'Add student'} <span>→</span></button>
          {editingId && <button className="cancel-btn" type="button" onClick={cancelEdit}>Cancel editing</button>}
        </form>
      </section>

      <section className="panel list-panel">
        <div className="list-header"><div><p className="eyebrow">DIRECTORY</p><h2>Student records</h2></div><span className="count">{students.length} records</span></div>
        <div className="search-box"><span>⌕</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name or email..." /></div>
        {loading ? <div className="empty">Loading students...</div> : students.length === 0 ? <div className="empty"><span>◌</span><strong>No students found</strong><p>Add a student or try another search.</p></div> :
          <div className="table-wrap"><table><thead><tr><th>STUDENT</th><th>COURSE</th><th>YEAR</th><th>ACTIONS</th></tr></thead>
          <tbody>{students.map(student => <tr key={student.id}>
            <td><div className="student-cell"><span className="avatar">{student.name.charAt(0).toUpperCase()}</span><div><strong>{student.name}</strong><small>{student.email}</small></div></div></td>
            <td>{student.course}</td><td><span className="year-pill">Year {student.year}</span></td>
            <td><div className="actions"><button className="edit-btn" onClick={() => editStudent(student)} aria-label="Edit student">Edit</button><button className="delete-btn" onClick={() => deleteStudent(student.id)} aria-label="Delete student">Delete</button></div></td>
          </tr>)}</tbody></table></div>}
      </section>
    </section>
    <footer>Built with <b>Spring Boot</b>, <b>React</b> & <b>MySQL</b> <span>StudentHub · Portfolio Project</span></footer>
  </main>
}
