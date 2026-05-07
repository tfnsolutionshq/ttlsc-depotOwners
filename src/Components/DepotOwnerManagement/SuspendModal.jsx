import React, { useState } from 'react'
import { FaTimes } from 'react-icons/fa'
import { useDepotOwners, DEPOT_OWNER_STATUS } from '../../context/DepotOwnersContext'

export default function SuspendModal({ owner, isOpen, onClose, onSuccess }) {
  const { updateDepotOwner, addAuditEntry } = useDepotOwners()
  const [reason, setReason] = useState('')
  const [endDate, setEndDate] = useState('')

  if (!isOpen || !owner) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!reason.trim()) return
    updateDepotOwner(owner.id, {
      status: DEPOT_OWNER_STATUS.SUSPENDED,
      suspensionReason: reason.trim(),
      suspensionEndDate: endDate || null,
    })
    addAuditEntry({ depotOwnerId: owner.id, action: 'suspended', by: 'admin', reason: reason.trim(), meta: endDate ? { suspensionEndDate: endDate } : {} })
    setReason('')
    setEndDate('')
    onSuccess?.()
    onClose()
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-gray-800">Suspend Depot Owner</h3>
          <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-600"><FaTimes /></button>
        </div>
        <p className="text-sm text-gray-600 mb-4">Suspension requires a reason and optional end date. Depots will be unavailable in Loading Control until reactivation.</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Reason *</label>
            <textarea value={reason} onChange={(e) => setReason(e.target.value)} required rows={3} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-amber-500" placeholder="e.g. Temporary suspension pending compliance review" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Suspension end date (optional)</label>
            <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-amber-500" />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 py-2 border border-gray-200 rounded-lg text-gray-700 text-sm font-medium hover:bg-gray-50">Cancel</button>
            <button type="submit" className="flex-1 py-2 bg-amber-500 text-white rounded-lg text-sm font-medium hover:bg-amber-600">Suspend</button>
          </div>
        </form>
      </div>
    </div>
  )
}
