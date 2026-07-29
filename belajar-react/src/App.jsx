import { useState } from 'react'
import './App.css'
import KartuProfil from './KartuProfil'
import TodoList from './TodoList' // 1. Import komponen Todo List yang baru saja kita buat

function App() {
  // Kita kembalikan ke state murni tanpa variabel global luar agar kode tetap bersih
  const [skor, setSkor] = useState(0)

  const tambahSkor = () => {
    setSkor(skor + 1)
  }

  const resetSkor = () => {
    setSkor(0)
  }

  return (
    <div className="app-container">
      <div className="glass-card">
        <h1>Belajar React 🚀 by Yunique</h1>
        <p className="subtitle">Selamat datang di dunia komponen!</p>
        
        {/* --- WIDGET 1: PENGHITUNG SKOR --- */}
        <div className="skor-display">
          <span>Skor Kamu</span>
          <h2>{skor}</h2>
        </div>

        <div className="button-group">
          <button className="btn-primary" onClick={tambahSkor}>
            Tambah +1
          </button>
          <button className="btn-secondary" onClick={resetSkor}>
            Reset
          </button>
        </div>

        {/* --- WIDGET 2: APLIKASI TODO LIST (Daftar Tugas) --- */}
        <TodoList />

        {/* --- WIDGET 3: KARTU PROFIL --- */}
        <div className="creator-section">
          <h3 className="section-title">Pembuat Aplikasi</h3>
          <div className="profile-list">
            <KartuProfil nama="Yunique" peran="Lead Developer" />
            <KartuProfil nama="Antigravity" peran="AI Mentor" />
            <KartuProfil nama="Google" peran="Search Engine" />
          </div>
        </div>

        <p className="info" style={{ marginTop: '2rem' }}>
          Buka <code>src/App.jsx</code>, <code>src/TodoList.jsx</code> dan <code>src/KartuProfil.jsx</code> untuk melihat bagaimana Komponen & State bekerja.
        </p>
      </div>
    </div>
  )
}

export default App
