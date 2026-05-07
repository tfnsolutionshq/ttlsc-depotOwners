import React, { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaClipboardList, FaWarehouse, FaSearch } from 'react-icons/fa'
import DashboardLayout from '../Components/DashboardLayout/DashboardLayout'
import { useDepotOwners } from '../context/DepotOwnersContext'
import { formatDate } from '../utils/formatDate'

export default function WaybillsPage() {
  const navigate = useNavigate()
  const { depotOwners, getWaybillsByDepotIds } = useDepotOwners()
  const [depotFilter, setDepotFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')

  const allDepotIds = useMemo(() => depotOwners.flatMap((o) => (o.depots || []).map((d) => d.id)), [depotOwners])
  const waybills = useMemo(() => getWaybillsByDepotIds(allDepotIds), [getWaybillsByDepotIds, allDepotIds])

  const depotIdToInfo = useMemo(() => {
    const map = {}
    depotOwners.forEach((owner) => {
      (owner.depots || []).forEach((d) => { map[d.id] = { ownerId: owner.id, ownerName: owner.legalName, depotName: d.name } })
    })
    return map
  }, [depotOwners])

  const filtered = useMemo(() => {
    let list = waybills
    if (depotFilter) list = list.filter((w) => w.depotId === depotFilter)
    if (statusFilter) list = list.filter((w) => w.status === statusFilter)
    return list.sort((a, b) => new Date(b.date) - new Date(a.date))
  }, [waybills, depotFilter, statusFilter])

  const depotsForFilter = useMemo(() => {
    const depots = []
    depotOwners.forEach((owner) => {
      (owner.depots || []).forEach((d) => depots.push({ id: d.id, name: d.name, ownerName: owner.legalName }))
    })
    return depots
  }, [depotOwners])

  return (
    <DashboardLayout activeMenuItem="waybills">
      <div className="p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Waybills</h1>
          <p className="text-sm text-gray-500">Filter by depot; view waybills and delivery status.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
            <p className="text-sm text-gray-600">Total waybills</p>
            <p className="mt-1 text-2xl font-bold text-gray-900">{waybills.length}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
            <p className="text-sm text-gray-600">Completed</p>
            <p className="mt-1 text-2xl font-bold text-green-700">{waybills.filter((w) => w.status === 'Completed').length}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
            <p className="text-sm text-gray-600">In transit</p>
            <p className="mt-1 text-2xl font-bold text-blue-700">{waybills.filter((w) => w.status === 'In transit').length}</p>
          </div>
        </div>

        <div className="bg-white border border-gray-100 rounded-xl p-4 mb-6">
          <div className="flex flex-wrap gap-3 items-center">
            <div className="flex-1 min-w-[180px]">
              <label className="block text-xs font-medium text-gray-500 mb-1">Depot</label>
              <select
                value={depotFilter}
                onChange={(e) => setDepotFilter(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 text-sm"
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
                className="px-3 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 text-sm"
              >
                <option value="">All</option>
                <option value="Completed">Completed</option>
                <option value="In transit">In transit</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="bg-gray-50 border-b border-gray-100 p-4">
            <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
              <div className="text-xs font-medium text-gray-500 uppercase">Waybill</div>
              <div className="text-xs font-medium text-gray-500 uppercase">Date</div>
              <div className="text-xs font-medium text-gray-500 uppercase">Depot</div>
              <div className="text-xs font-medium text-gray-500 uppercase">Product</div>
              <div className="text-xs font-medium text-gray-500 uppercase">Quantity</div>
              <div className="text-xs font-medium text-gray-500 uppercase">Destination</div>
              <div className="text-xs font-medium text-gray-500 uppercase">Status</div>
            </div>
          </div>
          {filtered.length === 0 ? (
            <div className="text-center text-gray-600 text-sm py-8">No waybills found</div>
          ) : (
            filtered.map((w) => {
              const info = depotIdToInfo[w.depotId]
              return (
                <div key={w.id} className="bg-white border-b border-gray-100 p-4 hover:bg-gray-50">
                  <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
                    <div><p className="font-medium text-gray-900 text-sm">{w.waybillNumber}</p></div>
                    <div><p className="text-sm text-gray-800">{formatDate(w.date)}</p></div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{info?.depotName || w.depotId}</p>
                      <p className="text-xs text-gray-500">{info?.ownerName}</p>
                    </div>
                    <div><p className="text-sm text-gray-800">{w.product}</p></div>
                    <div><p className="text-sm text-gray-800">{w.quantity}</p></div>
                    <div><p className="text-sm text-gray-800">{w.destination}</p></div>
                    <div>
                      <span className={`text-xs px-2 py-1 rounded-full border ${w.status === 'Completed' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-blue-50 text-blue-700 border-blue-200'}`}>{w.status}</span>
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
