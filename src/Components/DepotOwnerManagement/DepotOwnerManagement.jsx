import React, { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaWarehouse, FaPhone, FaEnvelope, FaMapMarkerAlt, FaFilter } from 'react-icons/fa'
import { useDepotOwners, DEPOT_OWNER_STATUS } from '../../context/DepotOwnersContext'
import { getDepotOwnerDisplayName } from '../../context/DepotOwnersContext'

function StatCard({ title, value, subtitle, color }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">{title}</p>
        <span className={`w-8 h-8 rounded-lg flex items-center justify-center ${color}`}>
          <FaWarehouse className="text-white" />
        </span>
      </div>
      <p className="mt-3 text-2xl font-bold text-gray-900">{value}</p>
      {subtitle && <p className="text-xs text-gray-500 mt-1">{subtitle}</p>}
    </div>
  )
}

function getStatusBadgeClass(status) {
  const map = {
    [DEPOT_OWNER_STATUS.ACTIVE]: 'bg-green-50 text-green-700 border-green-200',
    [DEPOT_OWNER_STATUS.SUSPENDED]: 'bg-amber-50 text-amber-700 border-amber-200',
    [DEPOT_OWNER_STATUS.EXPIRED]: 'bg-orange-50 text-orange-700 border-orange-200',
    [DEPOT_OWNER_STATUS.INACTIVE]: 'bg-gray-100 text-gray-600 border-gray-200',
  }
  return map[status] || 'bg-gray-100 text-gray-700 border-gray-200'
}

function formatStatusLabel(status) {
  if (!status) return 'Unknown'
  return status.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}

function DepotOwnerRow({ owner, onViewClick }) {
  const primaryContact = owner.contacts?.[0]
  return (
    <div className="bg-white border-b border-gray-100 p-3 hover:bg-gray-50">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0">
            <FaWarehouse className="text-amber-600" />
          </div>
          <div className="flex-1 grid grid-cols-1 gap-3 min-w-0 md:grid-cols-4">
            <div className="min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{getDepotOwnerDisplayName(owner)}</p>
              <p className="text-xs text-gray-500 truncate">{owner.id} · {(owner.depots || []).length} depot(s)</p>
            </div>
            <div className="min-w-0">
              <p className="text-xs text-gray-800 truncate">{primaryContact?.email || owner.signatory || '—'}</p>
            </div>
            <div className="min-w-0">
              <p className="text-xs text-gray-800 truncate">{primaryContact?.phone || '—'}</p>
            </div>
            <div className="min-w-0">
              <p className="text-xs text-gray-800 truncate">{owner.address || '—'}</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className={`text-xs px-1.5 py-0.5 rounded-full border ${getStatusBadgeClass(owner.status)}`}>
            {formatStatusLabel(owner.status)}
          </span>
          <button onClick={() => onViewClick && onViewClick(owner)} className="px-2 py-1 text-xs rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-800">
            View
          </button>
        </div>
      </div>
    </div>
  )
}

export default function DepotOwnerManagement() {
  const navigate = useNavigate()
  const { depotOwners } = useDepotOwners()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')

  const filtered = useMemo(() => {
    let list = depotOwners
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(
        (d) =>
          (d.legalName || '').toLowerCase().includes(q) ||
          (d.id || '').toLowerCase().includes(q) ||
          (d.registrationNumber || '').toLowerCase().includes(q) ||
          (d.signatory || '').toLowerCase().includes(q)
      )
    }
    if (statusFilter) list = list.filter((d) => d.status === statusFilter)
    return list
  }, [depotOwners, search, statusFilter])

  const handleView = (owner) => navigate(`/depot-owners/${owner.id}`, { state: { owner } })

  const activeCount = depotOwners.filter((d) => d.status === DEPOT_OWNER_STATUS.ACTIVE).length
  const suspendedCount = depotOwners.filter((d) => d.status === DEPOT_OWNER_STATUS.SUSPENDED).length

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Depot Owners Management</h1>
          <p className="text-sm text-gray-500">Onboarding, lifecycle management, depots, and operations</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/depot-owners/register')}
            className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 shadow-lg shadow-green-500/30 transition-all transform hover:-translate-y-0.5"
          >
            Register Depot Owner
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <StatCard title="Total Depot Owners" value={depotOwners.length} subtitle="All registered" color="bg-amber-500" />
        <StatCard title="Active" value={activeCount} subtitle="Fully operational" color="bg-green-500" />
        <StatCard title="Suspended" value={suspendedCount} subtitle="Temporarily barred" color="bg-amber-500" />
        <StatCard
          title="Inactive / Expired"
          value={depotOwners.filter((d) => d.status === DEPOT_OWNER_STATUS.INACTIVE || d.status === DEPOT_OWNER_STATUS.EXPIRED).length}
          subtitle="Lifecycle status"
          color="bg-gray-500"
        />
      </div>

      <div className="bg-white border border-gray-100 rounded-xl p-4 mb-6">
        <div className="flex flex-wrap gap-3 items-center">
          <div className="flex-1 min-w-[200px]">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by legal name, ID, registration, signatory..."
              className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          <div className="flex items-center gap-2">
            <FaFilter className="text-gray-500" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-green-500 text-sm"
            >
              <option value="">All statuses</option>
              {Object.values(DEPOT_OWNER_STATUS).map((s) => (
                <option key={s} value={s}>{formatStatusLabel(s)}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="bg-gray-50 border-b border-gray-100 p-3">
          <div className="flex items-center gap-3">
            <div className="w-6" />
            <div className="flex-1 grid grid-cols-1 gap-3 md:grid-cols-4">
              <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">Legal Name / ID</div>
              <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">Contact Email</div>
              <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">Phone</div>
              <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">Address</div>
            </div>
            <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">Status / Actions</div>
          </div>
        </div>
        {filtered.length === 0 ? (
          <div className="text-center text-gray-600 text-sm py-8">No depot owners found</div>
        ) : (
          filtered.map((owner) => <DepotOwnerRow key={owner.id} owner={owner} onViewClick={handleView} />)
        )}
      </div>
    </div>
  )
}
