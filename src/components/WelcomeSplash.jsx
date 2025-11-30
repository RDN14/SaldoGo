import React from 'react'

export default function WelcomeSplash({ name }) {
  return (
    <div className="fixed top-8 left-1/2 -translate-x-1/2 z-50 animate-slideIn">
      <div className="bg-gradient-to-r from-accent to-primary text-white px-6 py-3 rounded-lg shadow-xl">
        <div className="text-lg font-semibold">✨ Selamat Datang, {name}!</div>
        <div className="text-sm opacity-90">Siap atur keuanganmu hari ini?</div>
      </div>
    </div>
  )
}
