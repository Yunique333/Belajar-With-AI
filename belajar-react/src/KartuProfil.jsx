import React, { useState } from 'react'
function KartuProfil(props) {
  const [like, setLike] = useState(0)

  return (
    <div className="profile-card">
      <div className="profile-avatar">👤</div>
      <h3>{props.nama}</h3>
      <p className="profile-role">{props.peran}</p>

      <button
        className="btn-like"
        onClick={() => setLike(like + 1)}
      >
        👍 {like}
      </button>
    </div>
  )
}

export default KartuProfil
