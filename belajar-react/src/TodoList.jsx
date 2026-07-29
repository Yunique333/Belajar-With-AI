import React, { useState, useEffect } from 'react' // 1. Import useEffect dari React

function TodoList() {
  // 2. Mengambil data dari LocalStorage saat pertama kali aplikasi dibuka
  const [daftarTugas, setDaftarTugas] = useState(() => {
    const dataTersimpan = localStorage.getItem('daftarTugas')
    // Jika ada data tersimpan, gunakan data tersebut. Jika tidak, gunakan daftar default bawaan
    return dataTersimpan ? JSON.parse(dataTersimpan) : [
      { id: 1, teks: 'Belajar HTML & CSS dasar 🎨', selesai: true },
      { id: 2, teks: 'Latihan interaksi JavaScript modern ⚡', selesai: true },
      { id: 3, teks: 'Membangun aplikasi Todo List di React 📝', selesai: false }
    ]
  })

  const [inputTugas, setInputTugas] = useState('')
  const [filterAktif, setFilterAktif] = useState('semua')

  // 3. NEW: Gunakan useEffect untuk menyimpan data otomatis ke LocalStorage setiap kali 'daftarTugas' berubah
  useEffect(() => {
    localStorage.setItem('daftarTugas', JSON.stringify(daftarTugas))
  }, [daftarTugas]) // <--- [daftarTugas] adalah Dependency Array (pemicu aksi otomatis)

  const tambahTugas = (e) => {
    e.preventDefault()
    if (!inputTugas.trim()) return

    const tugasBaru = {
      id: Date.now(),
      teks: inputTugas,
      selesai: false
    }

    setDaftarTugas([...daftarTugas, tugasBaru])
    setInputTugas('')
  }

  const toggleSelesai = (id) => {
    const listUpdate = daftarTugas.map((tugas) => {
      if (tugas.id === id) {
        return { ...tugas, selesai: !tugas.selesai }
      }
      return tugas
    })
    setDaftarTugas(listUpdate)
  }

  const hapusTugas = (id) => {
    const filterSisa = daftarTugas.filter((tugas) => tugas.id !== id)
    setDaftarTugas(filterSisa)
  }

  const tugasTerfilter = daftarTugas.filter((tugas) => {
    if (filterAktif === 'aktif') {
      return !tugas.selesai
    }
    if (filterAktif === 'selesai') {
      return tugas.selesai
    }
    return true
  })

  return (
    <div className="todo-card">
      <h2>📝 Daftar Tugas Kamu</h2>
      <p className="todo-subtitle">Tulis rencanamu hari ini di bawah</p>

      <form onSubmit={tambahTugas} className="todo-form">
        <input
          type="text"
          placeholder="Ketik tugas baru..."
          value={inputTugas}
          onChange={(e) => setInputTugas(e.target.value)}
          className="todo-input"
        />
        <button type="submit" className="btn-add">Tambah</button>
      </form>

      <div className="filter-group">
        <button
          className={`btn-filter ${filterAktif === 'semua' ? 'active' : ''}`}
          onClick={() => setFilterAktif('semua')}
        >
          Semua
        </button>
        <button
          className={`btn-filter ${filterAktif === 'aktif' ? 'active' : ''}`}
          onClick={() => setFilterAktif('aktif')}
        >
          Belum Selesai
        </button>
        <button
          className={`btn-filter ${filterAktif === 'selesai' ? 'active' : ''}`}
          onClick={() => setFilterAktif('selesai')}
        >
          Selesai
        </button>
      </div>

      <ul className="todo-list">
        {tugasTerfilter.map((tugas) => (
          <li
            key={tugas.id}
            className={`todo-item ${tugas.selesai ? 'completed' : ''}`}
          >
            <div className="todo-item-content" onClick={() => toggleSelesai(tugas.id)}>
              <span className="checkbox">
                {tugas.selesai ? '✅' : '⬜'}
              </span>
              <span className="todo-text">{tugas.teks}</span>
            </div>

            <button>✏️</button>

            <button
              onClick={() => hapusTugas(tugas.id)}
              className="btn-delete"
              title="Hapus tugas"
            >
              🗑️
            </button>
          </li>
        ))}
      </ul>

      <div className="todo-footer">
        <span>
          Total Tugas Terlihat: {tugasTerfilter.length} | Selesai: {daftarTugas.filter(t => t.selesai).length}
        </span>
      </div>
    </div>
  )
}

export default TodoList
