import { useRef, useState } from 'react'

function UseRefForm() {
  const nameRef = useRef()
  const divisionRef = useRef()
  const messageRef = useRef()
  const [submitted, setSubmitted] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted({
      name: nameRef.current.value,
      division: divisionRef.current.value,
      message: messageRef.current.value,
    })
  }

  return (
    <div>
      <h1>UseRef Form</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name</label>
          <input type="text" ref={nameRef} required />
        </div>

        <div className="form-group">
          <label>Division</label>
          <select ref={divisionRef}>
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
          </select>
        </div>

        <div className="form-group">
          <label>Message</label>
          <textarea ref={messageRef} required />
        </div>

        <button type="submit">Submit</button>
      </form>

      {submitted && (
        <div className="submitted-data">
          <h2>Submitted Data</h2>
          <p><strong>Name:</strong> {submitted.name}</p>
          <p><strong>Division:</strong> {submitted.division}</p>
          <p><strong>Message:</strong> {submitted.message}</p>
        </div>
      )}
    </div>
  )
}

export default UseRefForm
