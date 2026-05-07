import React, { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaTruck, FaWarehouse, FaSearch, FaFilter } from 'react-icons/fa'
import DashboardLayout from '../Components/DashboardLayout/DashboardLayout'
import { useDepotOwners } from '../context/DepotOwnersContext'
import { formatDate } from '../utils/formatDate'

export default function LoadingControlPage() {
  const navigate = useNavigate()
  const { depotOwners, getLoadingByDepotIds } = useDepotOwners()
  const [depotFilter, setDepotFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')

  const allDepotIds = useMemo(() => {
    return depotOwners.flatMap((o) => (o.depots || []).map((d) => d.id))
  }, [depotOwners])

  const loadingEvents = useMemo(() => {
    return getLoadingByDepotIds(allDepotIds)
  }, [getLoadingByDepotIds, allDepotIds])

  const depotIdToOwner = useMemo(() => {
    const map = {}
    depotOwners.forEach((owner) => {
      (owner.depots || []).forEach((d) => { map[d.id] = { ownerId: owner.id, ownerName: owner.legalName, depotName: d.name } })
    })
    return map
  }, [depotOwners])

  const filtered = useMemo(() => {
    let list = loadingEvents
    if (depotFilter) list = list.filter((e) => e.depotId === depotFilter)
    if (statusFilter) list = list.filter((e) => e.status === statusFilter)
    return list.sort((a, b) => new Date(b.date) - new Date(a.date))
  }, [loadingEvents, depotFilter, statusFilter])

  const depotsForFilter = useMemo(() => {
    const depots = []
    depotOwners.forEach((owner) => {
      (owner.depots || []).forEach((d) => depots.push({ id: d.id, name: d.name, ownerName: owner.legalName }))
    })
    return depots
  }, [depotOwners])

  return (
    <DashboardLayout activeMenuItem="loading-control">
      <div className="p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Loading Control</h1>
          <p className="text-sm text-gray-500">View and manage loading at depots. Filter by depot or status.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
            <p className="text-sm text-gray-600">Total loading events</p>
            <p className="mt-1 text-2xl font-bold text-gray-900">{loadingEvents.length}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
            <p className="text-sm text-gray-600">Loaded</p>
            <p className="mt-1 text-2xl font-bold text-green-700">{loadingEvents.filter((e) => e.status === 'Loaded').length}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
            <p className="text-sm text-gray-600">Loading</p>
            <p className="mt-1 text-2xl font-bold text-amber-700">{loadingEvents.filter((e) => e.status === 'Loading').length}</p>
          </div>
        </div>

        <div className="bg-white border border-gray-100 rounded-xl p-4 mb-6">
          <div className="flex flex-wrap gap-3 items-center">
            <div className="flex-1 min-w-[180px]">
              <label className="block text-xs font-medium text-gray-500 mb-1">Depot</label>
              <select
                value={depotFilter}
                onChange={(e) => setDepotFilter(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-green-500 text-sm"
              >
                <option value="">All depots</option>
                {depotsForFilter.map((d) => (
                  <option key={d.id} value={d.id}>{d.name} ({d.ownerName})</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Status</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-green-500 text-sm"
              >
                <option value="">All</option>
                <option value="Loaded">Loaded</option>
                <option value="Loading">Loading</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="bg-gray-50 border-b border-gray-100 p-4">
            <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
              <div className="text-xs font-medium text-gray-500 uppercase">Date / Time</div>
              <div className="text-xs font-medium text-gray-500 uppercase">Depot</div>
              <div className="text-xs font-medium text-gray-500 uppercase">Product</div>
              <div className="text-xs font-medium text-gray-500 uppercase">Quantity</div>
              <div className="text-xs font-medium text-gray-500 uppercase">Tanker</div>
              <div className="text-xs font-medium text-gray-500 uppercase">Status</div>
            </div>
          </div>
          {filtered.length === 0 ? (
            <div className="text-center text-gray-600 text-sm py-8">No loading events found</div>
          ) : (
            filtered.map((e) => {
              const info = depotIdToOwner[e.depotId]
              return (
                <div key={e.id} className="bg-white border-b border-gray-100 p-4 hover:bg-gray-50">
                  <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                    <div><p className="text-sm text-gray-800">{formatDate(e.date)} {e.time}</p></div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{info?.depotName || e.depotId}</p>
                      <p className="text-xs text-gray-500">{info?.ownerName}</p>
                    </div>
                    <div><p className="text-sm text-gray-800">{e.product}</p></div>
                    <div><p className="text-sm text-gray-800">{e.quantity}</p></div>
                    <div><p className="text-sm text-gray-800">{e.tanker}</p></div>
                    <div>
                      <span className={`text-xs px-2 py-1 rounded-full border ${e.status === 'Loaded' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-amber-50 text-amber-700 border-amber-200'}`}>{e.status}</span>
                    </div>
                  </div>
                </div>
              )
            })
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
