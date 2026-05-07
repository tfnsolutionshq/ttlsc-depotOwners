import React, { useState } from 'react'
import { FaTimes, FaUniversity, FaCreditCard } from 'react-icons/fa'
import { useDepotOwners } from '../../context/DepotOwnersContext'

export default function BankDetailsModal({ owner, isOpen, onClose, onSuccess }) {
  const { updateDepotOwner } = useDepotOwners()
  const [form, setForm] = useState({
    bankName: '',
    accountNumber: '',
    accountName: '',
  })

  React.useEffect(() => {
    if (owner?.bankDetails) {
      setForm({
        bankName: owner.bankDetails.bankName || '',
        accountNumber: owner.bankDetails.accountNumber || '',
        accountName: owner.bankDetails.accountName || '',
      })
    } else {
      setForm({ bankName: '', accountNumber: '', accountName: '' })
    }
  }, [owner])

  if (!isOpen || !owner) return null

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    updateDepotOwner(owner.id, { bankDetails: form.bankName || form.accountNumber || form.accountName ? form : null })
    onSuccess?.()
    onClose()
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-gray-800">Bank / Payment details</h3>
          <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-600"><FaTimes /></button>
        </div>
        <p className="text-sm text-gray-600 mb-4">Optional. Used for settlements if needed.</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Bank name</label>
            <div className="relative">
              <FaUniversity className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" name="bankName" value={form.bankName} onChange={handleChange} className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-green-500" placeholder="e.g. GTBank" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Account number</label>
            <div className="relative">
              <FaCreditCard className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" name="accountNumber" value={form.accountNumber} onChange={handleChange} className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-green-500" placeholder="0123456789" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Account name</label>
            <input type="text" name="accountName" value={form.accountName} onChange={handleChange} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-green-500" placeholder="Legal name on account" />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 py-2 border border-gray-200 rounded-lg text-gray-700 text-sm font-medium hover:bg-gray-50">Cancel</button>
            <button type="submit" className="flex-1 py-2 bg-green-500 text-white rounded-lg text-sm font-medium hover:bg-green-600">Save</button>
          </div>
        </form>
      </div>
    </div>
  )
}
