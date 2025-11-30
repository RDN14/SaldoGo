import { useState } from "react";
import { saveUser } from "../api/storage";

export default function Profile({ user, onUpdate }) {
  const [nama, setNama] = useState(user.nama);

  function update() {
    const newUser = { nama };
    saveUser(newUser);
    onUpdate(newUser);
  }

  return (
    <div className="text-white max-w-sm mx-auto mt-20">
      <h2 className="text-3xl mb-6">Edit Profile</h2>

      <input
        className="p-2 rounded text-black w-full"
        value={nama}
        onChange={(e) => setNama(e.target.value)}
      />
      <button className="bg-indigo-600 p-2 rounded mt-4 w-full" onClick={update}>
        Simpan
      </button>
    </div>
  );
}
