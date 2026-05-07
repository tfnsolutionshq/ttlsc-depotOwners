import React, { useState } from 'react'
import { FaTimes, FaFileAlt, FaCalendar } from 'react-icons/fa'
import { useDepotOwners } from '../../context/DepotOwnersContext'
import { formatDate } from '../../utils/formatDate'

const DOC_FIELDS = [
  { key: 'businessRegistrationExpiry', label: 'Business registration expiry' },
  { key: 'operatingLicenseExpiry', label: 'Operating license expiry' },
]

export default function DocumentRenewalModal({ owner, isOpen, onClose, onSuccess }) {
  const { updateDepotOwner } = useDepotOwners()
  const [form, setForm] = useState({ businessRegistrationExpiry: '', operatingLicenseExpiry: '' })

  if (!isOpen || !owner) return null

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const updates = {}
    if (form.businessRegistrationExpiry) updates.businessRegistrationExpiry = form.businessRegistrationExpiry
    if (form.operatingLicenseExpiry) updates.operatingLicenseExpiry = form.operatingLicenseExpiry
    if (Object.keys(updates).length) {
      updateDepotOwner(owner.id, updates)
    }
    setForm({ businessRegistrationExpiry: '', operatingLicenseExpiry: '' })
    onSuccess?.()
    onClose()
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-gray-800">Document renewal</h3>
          <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-600"><FaTimes /></button>
        </div>
        <p className="text-sm text-gray-600 mb-4">Update expiry dates for business registration and operating license. Notifications can be sent 30/7/1 day before expiry.</p>
        <div className="space-y-2 mb-4 text-sm">
          <p className="font-medium text-gray-700">Current values:</p>
          <p><FaCalendar className="inline text-gray-400 mr-2" /> Business registration: {formatDate(owner.businessRegistrationExpiry)}</p>
          <p><FaFileAlt className="inline text-gray-400 mr-2" /> Operating license: {formatDate(owner.operatingLicenseExpiry)}</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          {DOC_FIELDS.map(({ key, label }) => (
            <div key={key}>
              <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">{label}</label>
              <input type="date" name={key} value={form[key] || ''} onChange={handleChange} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-green-500" />
            </div>
          ))}
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 py-2 border border-gray-200 rounded-lg text-gray-700 text-sm font-medium hover:bg-gray-50">Cancel</button>
            <button type="submit" className="flex-1 py-2 bg-green-500 text-white rounded-lg text-sm font-medium hover:bg-green-600">Update</button>
          </div>
        </form>
      </div>
    </div>
  )
}
