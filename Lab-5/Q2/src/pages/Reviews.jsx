const reviews = [
  { id: 1, name: 'Alice M.', text: 'Absolutely love my new sofa. Great quality!' },
  { id: 2, name: 'Bob K.', text: 'The dining table is sturdy and looks beautiful.' },
  { id: 3, name: 'Carol S.', text: 'Fast delivery and excellent customer service.' },
]

function Reviews() {
  return (
    <div>
      <h1>Customer Reviews</h1>
      <p>See what our customers are saying:</p>
      {reviews.map((r) => (
        <div key={r.id} className="review-card">
          <strong>{r.name}</strong>
          <p>{r.text}</p>
        </div>
      ))}
    </div>
  )
}

export default Reviews
