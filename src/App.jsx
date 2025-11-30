import React, { useState } from "react";
import Login from "./pages/Auth/Login";
// import komponen lain seperti Dashboard jika sudah tersedia

function App() {
  const [user, setUser] = useState(null);

  // menangani login, simpan user yg login di state
  const handleLogin = (userData) => {
    setUser(userData);
  };

  // contoh halaman dashboard (bisa diganti dengan komponen Dashboard sungguhan)
  const Dashboard = ({ user }) => (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-tr from-indigo-100 to-violet-200">
      <h2 className="text-2xl font-bold mb-2 text-violet-700">Selamat Datang, {user.name}!</h2>
      <p className="text-gray-600 mb-6">Ini adalah dashboard SaldoGo-mu 🎉</p>
      {/* Tambahkan konten dashboard asli di sini */}
      <button
        className="py-2 px-4 bg-violet-500 text-white rounded-lg hover:bg-violet-600"
        onClick={() => setUser(null)}
      >
        Logout
      </button>
    </div>
  );

  return (
    <div className="min-h-screen">
      {/* Jika user belum login tampilkan halaman login, jika sudah login tampilkan dashboard */}
      {!user ? (
        <Login onLogin={handleLogin} />
      ) : (
        <Dashboard user={user} />
      )}
    </div>
  );
}

export default App;