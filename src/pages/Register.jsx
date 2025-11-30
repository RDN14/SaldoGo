import { useState } from "react";
import { saveUser } from "../../api/storage";

export default function Register({ onRegister }) {
  const [nama, setNama] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const user = { nama };
    saveUser(user);
    onRegister(user);
  }

  return (
    <div className="text-white max-w-sm mx-auto mt-20">
      <h2 className="text-3xl mb-6">Register</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          className="p-2 rounded text-black"
          placeholder="Nama..."
          value={nama}
          onChange={(e) => setNama(e.target.value)}
        />
        <button className="bg-green-600 p-2 rounded">Register</button>
      </form>
    </div>
  );
}
