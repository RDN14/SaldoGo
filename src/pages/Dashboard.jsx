import { useEffect, useState } from "react";
import {
  getTransactions,
  saveTransactions,
} from "../api/storage";

export default function Dashboard({ user }) {
  const [list, setList] = useState(getTransactions());
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");

  function addItem() {
    const newItem = {
      id: Date.now(),
      text,
      amount: parseInt(amount),
    };
    const newList = [...list, newItem];
    setList(newList);
    saveTransactions(newList);
    setText("");
    setAmount("");
  }

  function deleteItem(id) {
    const newList = list.filter((i) => i.id !== id);
    setList(newList);
    saveTransactions(newList);
  }

  return (
    <div className="text-white mt-10">
      <h2 className="text-3xl">Selamat datang, {user.nama} 👋</h2>

      <div className="mt-6 p-4 bg-gray-800 rounded-lg">
        <h3 className="text-xl mb-2">Tambah Transaksi</h3>
        <input
          className="text-black p-2 rounded mr-2"
          placeholder="Deskripsi..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <input
          className="text-black p-2 rounded mr-2"
          placeholder="Jumlah"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button className="bg-indigo-600 p-2 rounded" onClick={addItem}>
          Tambah
        </button>
      </div>

      <h3 className="text-xl mt-6">Daftar Transaksi</h3>
      <ul className="mt-4">
        {list.map((item) => (
          <li key={item.id} className="flex justify-between p-2 bg-gray-700 mt-2 rounded">
            <span>{item.text}</span>
            <span>{item.amount}</span>
            <button className="bg-red-600 px-3 py-1 rounded" onClick={() => deleteItem(item.id)}>
              Hapus
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
