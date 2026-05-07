import React, { useState } from 'react'
import { FaTimes, FaWarehouse, FaMapMarkerAlt, FaFileAlt } from 'react-icons/fa'
import { useDepotOwners } from '../../context/DepotOwnersContext'

const OPERATIONAL_STATUSES = ['operational', 'maintenance', 'pending_approval', 'suspended', 'inactive']

export default function AddDepotModal({ owner, isOpen, onClose, onSuccess }) {
  const { addDepotToOwner } = useDepotOwners()
  const [form, setForm] = useState({
    code: '',
    name: '',
    address: '',
    capacity: '',
    licenses: '',
    operationalStatus: 'operational',
  })

  if (!isOpen || !owner) return null

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const licenses = form.licenses ? form.licenses.split(',').map((s) => s.trim()).filter(Boolean) : []
    addDepotToOwner(owner.id, {
      code: form.code.trim(),
      name: form.name.trim(),
      address: form.address.trim(),
      capacity: form.capacity.trim(),
      licenses,
      operationalStatus: form.operationalStatus,
    })
    setForm({ code: '', name: '', address: '', capacity: '', licenses: '', operationalStatus: 'operational' })
    onSuccess?.()
    onClose()
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-gray-800">Add Depot</h3>
          <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-600"><FaTimes /></button>
        </div>
        <p className="text-sm text-gray-600 mb-4">Add a new depot under {owner.legalName}.</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Depot code *</label>
            <div className="relative">
              <FaWarehouse className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" name="code" required value={form.code} onChange={handleChange} className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-green-500" placeholder="e.g. PH-MAIN" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Depot name *</label>
            <input type="text" name="name" required value={form.name} onChange={handleChange} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-green-500" placeholder="e.g. Port Harcourt Main Depot" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Address *</label>
            <div className="relative">
              <FaMapMarkerAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" name="address" required value={form.address} onChange={handleChange} className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-green-500" placeholder="Full address" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Capacity</label>
            <input type="text" name="capacity" value={form.capacity} onChange={handleChange} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-green-500" placeholder="e.g. 50,000,000 L" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Licenses (comma-separated)</label>
            <div className="relative">
              <FaFileAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" name="licenses" value={form.licenses} onChange={handleChange} className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-green-500" placeholder="License 1, License 2" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Operational status</label>
            <select name="operationalStatus" value={form.operationalStatus} onChange={handleChange} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-green-500">
              {OPERATIONAL_STATUSES.map((s) => (
                <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>
              ))}
            </select>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 py-2 border border-gray-200 rounded-lg text-gray-700 text-sm font-medium hover:bg-gray-50">Cancel</button>
            <button type="submit" className="flex-1 py-2 bg-green-500 text-white rounded-lg text-sm font-medium hover:bg-green-600">Add Depot</button>
          </div>
        </form>
      </div>
    </div>
  )
}
