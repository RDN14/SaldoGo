import React, { useState, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'

export default function TransactionForm({ onSave, initial }) {
  const [title, setTitle] = useState(initial?.title || '')
  const [amount, setAmount] = useState(initial?.amount || '')
  const [type, setType] = useState(initial?.type || 'expense')
  const [category, setCategory] = useState(initial?.category || 'Umum')

  useEffect(()=> {
    setTitle(initial?.title || '')
    setAmount(initial?.amount || '')
    setType(initial?.type || 'expense')
    setCategory(initial?.category || 'Umum')
  }, [initial])

  function submit(e){
    e && e.preventDefault()
    if(!title || !amount) return
    const tx = { id: initial?.id || uuidv4(), title, amount: parseFloat(amount), type, category, date: new Date().toISOString() }
    onSave && onSave(tx)
    if(!initial){ setTitle(''); setAmount(''); setType('expense'); setCategory('Umum') }
  }

  return (
    <form onSubmit={submit} className="space-y-2">
      <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Deskripsi" className="w-full border p-2 rounded" />
      <div className="flex gap-2">
        <input value={amount} onChange={e=>setAmount(e.target.value)} placeholder="Nominal" type="number" className="flex-1 border p-2 rounded" />
        <select value={type} onChange={e=>setType(e.target.value)} className="w-36 border p-2 rounded">
          <option value="expense">Pengeluaran</option>
          <option value="income">Pemasukan</option>
        </select>
      </div>
      <input value={category} onChange={e=>setCategory(e.target.value)} placeholder="Kategori" className="w-full border p-2 rounded" />
      <button type="submit" className="btn-accent w-full py-2 rounded">{initial ? 'Simpan' : 'Tambah'}</button>
    </form>
  )
}
