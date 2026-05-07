import React from 'react'
import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../Components/DashboardLayout/DashboardLayout'
import { FaWarehouse, FaPlus, FaArrowRight, FaCheckCircle, FaClock, FaClipboardList, FaTruck } from 'react-icons/fa'
import { useDepotOwners, DEPOT_OWNER_STATUS } from '../context/DepotOwnersContext'

function DashboardPage() {
  const navigate = useNavigate()
  const { depotOwners } = useDepotOwners()

  const activeCount = depotOwners.filter((d) => d.status === DEPOT_OWNER_STATUS.ACTIVE).length
  const suspendedCount = depotOwners.filter((d) => d.status === DEPOT_OWNER_STATUS.SUSPENDED).length
  const totalDepots = depotOwners.reduce((acc, d) => acc + (d.depots?.length || 0), 0)

  return (
    <DashboardLayout>
      <div className="min-h-full bg-gradient-to-b from-gray-50/60 to-white">
        <div className="p-6 lg:p-8">
          <div className="mb-8">
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 tracking-tight">Depot Owners Dashboard</h1>
            <p className="mt-1 text-gray-500">Overview of depot owners, onboarding, depots, loading control, and waybills</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-8">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">Total depot owners</p>
                  <p className="mt-1 text-3xl font-bold text-gray-900">{depotOwners.length}</p>
                  <p className="mt-1 text-xs text-gray-500">Registered in system</p>
                </div>
                <span className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center">
                  <FaWarehouse className="text-amber-600 text-xl" />
                </span>
              </div>
              <button
                onClick={() => navigate('/depot-owners')}
                className="mt-4 w-full flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-amber-600 bg-amber-50 rounded-xl hover:bg-amber-100 transition-colors"
              >
                View all
                <FaArrowRight className="text-xs" />
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">Active</p>
                  <p className="mt-1 text-3xl font-bold text-gray-900">{activeCount}</p>
                  <p className="mt-1 text-xs text-gray-500">Fully operational</p>
                </div>
                <span className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                  <FaCheckCircle className="text-emerald-600 text-xl" />
                </span>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">Suspended</p>
                  <p className="mt-1 text-3xl font-bold text-gray-900">{suspendedCount}</p>
                  <p className="mt-1 text-xs text-gray-500">Temporarily barred</p>
                </div>
                <span className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center">
                  <FaClock className="text-amber-600 text-xl" />
                </span>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">Total depots</p>
                  <p className="mt-1 text-3xl font-bold text-gray-900">{totalDepots}</p>
                  <p className="mt-1 text-xs text-gray-500">Across all owners</p>
                </div>
                <span className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                  <FaWarehouse className="text-blue-600 text-xl" />
                </span>
              </div>
              <button
                onClick={() => navigate('/depots')}
                className="mt-4 w-full flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-blue-600 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors"
              >
                View depots
                <FaArrowRight className="text-xs" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/80">
                  <h2 className="text-base font-semibold text-gray-900">Quick actions</h2>
                  <p className="text-sm text-gray-500 mt-0.5">Shortcuts to common tasks</p>
                </div>
                <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    onClick={() => navigate('/depot-owners/register')}
                    className="flex items-center gap-4 p-4 rounded-xl border-2 border-dashed border-gray-200 hover:border-amber-300 hover:bg-amber-50/50 transition-all text-left group"
                  >
                    <span className="w-12 h-12 rounded-xl bg-amber-500 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <FaPlus className="text-white text-lg" />
                    </span>
                    <div>
                      <p className="font-semibold text-gray-900">Register depot owner</p>
                      <p className="text-sm text-gray-500">Start onboarding</p>
                    </div>
                  </button>
                  <button
                    onClick={() => navigate('/depot-owners')}
                    className="flex items-center gap-4 p-4 rounded-xl border border-gray-200 hover:border-amber-200 hover:bg-gray-50 transition-all text-left group"
                  >
                    <span className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center shrink-0 group-hover:bg-amber-100 transition-colors">
                      <FaWarehouse className="text-gray-600 group-hover:text-amber-600 text-lg" />
                    </span>
                    <div>
                      <p className="font-semibold text-gray-900">Manage depot owners</p>
                      <p className="text-sm text-gray-500">View and edit list</p>
                    </div>
                  </button>
                  <button
                    onClick={() => navigate('/depots')}
                    className="flex items-center gap-4 p-4 rounded-xl border border-gray-200 hover:border-blue-200 hover:bg-blue-50/30 transition-all text-left group"
                  >
                    <span className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center shrink-0">
                      <FaWarehouse className="text-blue-600 text-lg" />
                    </span>
                    <div>
                      <p className="font-semibold text-gray-900">All depots</p>
                      <p className="text-sm text-gray-500">View depots by owner</p>
                    </div>
                  </button>
                  <button
                    onClick={() => navigate('/loading-control')}
                    className="flex items-center gap-4 p-4 rounded-xl border border-gray-200 hover:border-green-200 hover:bg-green-50/30 transition-all text-left group sm:col-span-2"
                  >
                    <span className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center shrink-0">
                      <FaTruck className="text-green-600 text-lg" />
                    </span>
                    <div>
                      <p className="font-semibold text-gray-900">Loading control</p>
                      <p className="text-sm text-gray-500">View and manage loading at depots</p>
                    </div>
                  </button>
                  <button
                    onClick={() => navigate('/waybills')}
                    className="flex items-center gap-4 p-4 rounded-xl border border-gray-200 hover:border-indigo-200 hover:bg-indigo-50/30 transition-all text-left group sm:col-span-2"
                  >
                    <span className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center shrink-0">
                      <FaClipboardList className="text-indigo-600 text-lg" />
                    </span>
                    <div>
                      <p className="font-semibold text-gray-900">Waybills</p>
                      <p className="text-sm text-gray-500">Filter by depot; reports</p>
                    </div>
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <h2 className="text-base font-semibold text-gray-900 mb-1">Welcome</h2>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Use <strong>Depot Owners Management</strong> to register depot owners, add depots, update contacts and documents. Use <strong>Loading Control</strong> and <strong>Waybills</strong> for operations linked to depots.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default DashboardPage
