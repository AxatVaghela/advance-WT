import { useState } from 'react'

function Reviews() {
  const [form, setForm] = useState({
    name: '',
    rating: '5',
    buyAgain: false,
    message: '',
  })
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(null)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (form.message.length >= 25) {
      setError('Message must be less than 25 characters.')
      return
    }
    setError('')
    setSubmitted({ ...form })
  }

  return (
    <div>
      <h1>Customer Review</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name</label>
          <input type="text" name="name" value={form.name} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Rating</label>
          <select name="rating" value={form.rating} onChange={handleChange}>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
          </select>
        </div>

        <div className="form-group checkbox-group">
          <input type="checkbox" name="buyAgain" checked={form.buyAgain} onChange={handleChange} />
          <label>Interested in buying again</label>
        </div>

        <div className="form-group">
          <label>Message</label>
          <textarea name="message" value={form.message} onChange={handleChange} required />
          {error && <p className="error">{error}</p>}
        </div>

        <button type="submit">Submit Review</button>
      </form>

      {submitted && (
        <div className="submitted-data">
          <h2>Submitted Review</h2>
          <p><strong>Name:</strong> {submitted.name}</p>
          <p><strong>Rating:</strong> {submitted.rating} / 5</p>
          <p><strong>Buy Again:</strong> {submitted.buyAgain ? 'Yes' : 'No'}</p>
          <p><strong>Message:</strong> {submitted.message}</p>
        </div>
      )}
    </div>
  )
}

export default Reviews
