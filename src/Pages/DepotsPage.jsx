import React, { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaWarehouse, FaMapMarkerAlt, FaSearch, FaFilter } from 'react-icons/fa'
import DashboardLayout from '../Components/DashboardLayout/DashboardLayout'
import { useDepotOwners, DEPOT_OWNER_STATUS } from '../context/DepotOwnersContext'
import { getDepotOwnerDisplayName } from '../context/DepotOwnersContext'

function formatStatusLabel(s) {
  return (s || '').replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}

export default function DepotsPage() {
  const navigate = useNavigate()
  const { depotOwners } = useDepotOwners()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')

  const allDepots = useMemo(() => {
    const list = []
    depotOwners.forEach((owner) => {
      (owner.depots || []).forEach((depot) => {
        list.push({ ...depot, ownerId: owner.id, ownerName: getDepotOwnerDisplayName(owner), ownerStatus: owner.status })
      })
    })
    return list
  }, [depotOwners])

  const filtered = useMemo(() => {
    let list = allDepots
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(
        (d) =>
          (d.name || '').toLowerCase().includes(q) ||
          (d.code || '').toLowerCase().includes(q) ||
          (d.ownerName || '').toLowerCase().includes(q)
      )
    }
    if (statusFilter) list = list.filter((d) => d.operationalStatus === statusFilter)
    return list
  }, [allDepots, search, statusFilter])

  const operationalCount = allDepots.filter((d) => d.operationalStatus === 'operational').length

  return (
    <DashboardLayout activeMenuItem="depots">
      <div className="p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">All Depots</h1>
          <p className="text-sm text-gray-500">View depots across all depot owners. Filter by depot or owner.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
            <p className="text-sm text-gray-600">Total depots</p>
            <p className="mt-1 text-2xl font-bold text-gray-900">{allDepots.length}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
            <p className="text-sm text-gray-600">Operational</p>
            <p className="mt-1 text-2xl font-bold text-green-700">{operationalCount}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
            <p className="text-sm text-gray-600">Depot owners</p>
            <p className="mt-1 text-2xl font-bold text-gray-900">{depotOwners.length}</p>
          </div>
        </div>

        <div className="bg-white border border-gray-100 rounded-xl p-4 mb-6">
          <div className="flex flex-wrap gap-3 items-center">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by depot name, code, or owner..."
                  className="w-full pl-10 pr-3 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <FaFilter className="text-gray-500" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-amber-500 text-sm"
              >
                <option value="">All statuses</option>
                <option value="operational">Operational</option>
                <option value="maintenance">Maintenance</option>
                <option value="pending_approval">Pending approval</option>
                <option value="suspended">Suspended</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="bg-gray-50 border-b border-gray-100 p-3">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">Depot</div>
              <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">Owner</div>
              <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">Address / Capacity</div>
              <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">Status</div>
              <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">Actions</div>
            </div>
          </div>
          {filtered.length === 0 ? (
            <div className="text-center text-gray-600 text-sm py-8">No depots found</div>
          ) : (
            filtered.map((depot) => (
              <div key={`${depot.ownerId}-${depot.id}`} className="bg-white border-b border-gray-100 p-4 hover:bg-gray-50 flex items-center">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0">
                    <FaWarehouse className="text-amber-600" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-gray-900">{depot.name}</p>
                    <p className="text-xs text-gray-500">{depot.code}</p>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-800 truncate">{depot.ownerName}</p>
                  <span className={`text-xs px-1.5 py-0.5 rounded-full border ${depot.ownerStatus === DEPOT_OWNER_STATUS.ACTIVE ? 'bg-green-50 text-green-700 border-green-200' : 'bg-gray-100 text-gray-600 border-gray-200'}`}>
                    {formatStatusLabel(depot.ownerStatus)}
                  </span>
                </div>
                <div className="flex-1 min-w-0 text-sm text-gray-600">
                  <p className="truncate">{depot.address}</p>
                  <p className="text-xs text-gray-500">{depot.capacity || '—'}</p>
                </div>
                <div>
                  <span className={`text-xs px-2 py-1 rounded-full border ${
                    depot.operationalStatus === 'operational' ? 'bg-green-50 text-green-700 border-green-200' :
                    depot.operationalStatus === 'maintenance' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                    'bg-gray-100 text-gray-600 border-gray-200'
                  }`}>
                    {formatStatusLabel(depot.operationalStatus)}
                  </span>
                </div>
                <div>
                  <button
                    onClick={() => navigate(`/depot-owners/${depot.ownerId}`)}
                    className="px-2 py-1 text-xs rounded-lg bg-amber-100 text-amber-700 hover:bg-amber-200"
                  >
                    View owner
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
