import React, { useState, useEffect } from 'react'
import { FaTimes, FaBuilding, FaIdCard, FaMapMarkerAlt, FaUser, FaPhone, FaEnvelope } from 'react-icons/fa'
import { useDepotOwners, DEPOT_OWNER_TYPE } from '../../context/DepotOwnersContext'

export default function EditDepotOwnerModal({ owner, isOpen, onClose, onSuccess }) {
  const { updateDepotOwner } = useDepotOwners()
  const [type, setType] = useState(owner?.type || 'organization')
  const [form, setForm] = useState({
    fullName: '',
    legalName: '',
    registrationNumber: '',
    taxId: '',
    address: '',
    signatory: '',
    phone: '',
    email: '',
  })

  useEffect(() => {
    if (owner) {
      setType(owner.type || 'organization')
      setForm({
        fullName: owner.fullName || '',
        legalName: owner.legalName || '',
        registrationNumber: owner.registrationNumber || '',
        taxId: owner.taxId || '',
        address: owner.address || '',
        signatory: owner.signatory || '',
        phone: owner.phone || '',
        email: owner.email || '',
      })
    }
  }, [owner])

  if (!isOpen || !owner) return null

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const updates = { type, ...form }
    updateDepotOwner(owner.id, updates)
    onSuccess?.()
    onClose()
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-gray-800">Edit depot owner</h3>
          <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-600"><FaTimes /></button>
        </div>
        <p className="text-sm text-gray-600 mb-4">Update the owner type and name. For a person, enter full name; for an organisation, enter legal name and registration details.</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Owner type</label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="type" checked={type === DEPOT_OWNER_TYPE.PERSON} onChange={() => setType(DEPOT_OWNER_TYPE.PERSON)} className="rounded-full border-gray-300 text-amber-500 focus:ring-amber-500" />
                <span className="text-sm font-medium text-gray-800">Person</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="type" checked={type === DEPOT_OWNER_TYPE.ORGANIZATION} onChange={() => setType(DEPOT_OWNER_TYPE.ORGANIZATION)} className="rounded-full border-gray-300 text-amber-500 focus:ring-amber-500" />
                <span className="text-sm font-medium text-gray-800">Organisation</span>
              </label>
            </div>
          </div>

          {type === DEPOT_OWNER_TYPE.PERSON ? (
            <>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Full name of owner *</label>
                <div className="relative">
                  <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="text" name="fullName" required value={form.fullName} onChange={handleChange} className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-amber-500" placeholder="Full name" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Phone</label>
                <div className="relative">
                  <FaPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="tel" name="phone" value={form.phone} onChange={handleChange} className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-amber-500" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Email</label>
                <div className="relative">
                  <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="email" name="email" value={form.email} onChange={handleChange} className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-amber-500" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Address *</label>
                <div className="relative">
                  <FaMapMarkerAlt className="absolute left-3 top-4 text-gray-400" />
                  <textarea name="address" required value={form.address} onChange={handleChange} rows={2} className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-amber-500 resize-none" />
                </div>
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Legal name of organisation *</label>
                <div className="relative">
                  <FaBuilding className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="text" name="legalName" required value={form.legalName} onChange={handleChange} className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-amber-500" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Registration number *</label>
                <div className="relative">
                  <FaIdCard className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="text" name="registrationNumber" required value={form.registrationNumber} onChange={handleChange} className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-amber-500" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Tax ID</label>
                <input type="text" name="taxId" value={form.taxId} onChange={handleChange} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-amber-500" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Address *</label>
                <div className="relative">
                  <FaMapMarkerAlt className="absolute left-3 top-4 text-gray-400" />
                  <textarea name="address" required value={form.address} onChange={handleChange} rows={2} className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-amber-500 resize-none" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Signatory *</label>
                <div className="relative">
                  <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="text" name="signatory" required value={form.signatory} onChange={handleChange} className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-amber-500" />
                </div>
              </div>
            </>
          )}

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 py-2 border border-gray-200 rounded-lg text-gray-700 text-sm font-medium hover:bg-gray-50">Cancel</button>
            <button type="submit" className="flex-1 py-2 bg-amber-500 text-white rounded-lg text-sm font-medium hover:bg-amber-600">Save changes</button>
          </div>
        </form>
      </div>
    </div>
  )
}
