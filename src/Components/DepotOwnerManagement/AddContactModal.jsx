import React, { useState } from 'react'
import { FaTimes, FaUser, FaEnvelope, FaPhone, FaBriefcase } from 'react-icons/fa'
import { useDepotOwners } from '../../context/DepotOwnersContext'

export default function AddContactModal({ owner, isOpen, onClose, onSuccess }) {
  const { addContact } = useDepotOwners()
  const [form, setForm] = useState({ name: '', role: '', phone: '', email: '' })

  if (!isOpen || !owner) return null

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    addContact(owner.id, form)
    setForm({ name: '', role: '', phone: '', email: '' })
    onSuccess?.()
    onClose()
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-gray-800">Add Designated Contact</h3>
          <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-600"><FaTimes /></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Name *</label>
            <div className="relative">
              <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" name="name" required value={form.name} onChange={handleChange} className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-green-500" placeholder="Full name" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Role</label>
            <div className="relative">
              <FaBriefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" name="role" value={form.role} onChange={handleChange} className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-green-500" placeholder="e.g. Operations Manager" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Phone *</label>
            <div className="relative">
              <FaPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="tel" name="phone" required value={form.phone} onChange={handleChange} className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-green-500" placeholder="+234 800 000 0000" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Email *</label>
            <div className="relative">
              <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="email" name="email" required value={form.email} onChange={handleChange} className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-green-500" placeholder="email@example.com" />
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 py-2 border border-gray-200 rounded-lg text-gray-700 text-sm font-medium hover:bg-gray-50">Cancel</button>
            <button type="submit" className="flex-1 py-2 bg-green-500 text-white rounded-lg text-sm font-medium hover:bg-green-600">Add Contact</button>
          </div>
        </form>
      </div>
    </div>
  )
}
