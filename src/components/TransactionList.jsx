import React from 'react'

export default function TransactionList({ items = [], onEdit, onDelete }) {
  if(items.length === 0) return <div className="py-6 text-center text-gray-500">Belum ada transaksi</div>
  return (
    <div className="divide-y">
      {items.map(tx => (
        <div key={tx.id} className="flex items-center justify-between py-3">
          <div>
            <div className="font-medium">{tx.title}</div>
            <div className="text-xs text-gray-500">{new Date(tx.date).toLocaleString()} · {tx.category}</div>
          </div>
          <div className="flex items-center gap-3">
            <div className={`font-semibold ${tx.type==='income' ? 'text-green-600':'text-red-500'}`}>Rp {Number(tx.amount).toLocaleString()}</div>
            <button onClick={()=>onEdit && onEdit(tx)} className="text-sm text-indigo-600">Edit</button>
            <button onClick={()=>onDelete && onDelete(tx.id)} className="text-sm text-red-500">Hapus</button>
          </div>
        </div>
      ))}
    </div>
  )
}
