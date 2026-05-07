import React, { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaWarehouse, FaMapMarkerAlt, FaBuilding, FaSearch, FaSignInAlt, FaTachometerAlt } from 'react-icons/fa'
import coatOfArm from '../assets/coatofarm.png'
import { useDepotOwners, DEPOT_OWNER_STATUS } from '../context/DepotOwnersContext'
import { getDepotOwnerDisplayName } from '../context/DepotOwnersContext'

function formatStatusLabel(s) {
  return (s || '').replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}

export default function LandingPage() {
  const navigate = useNavigate()
  const { depotOwners } = useDepotOwners()
  const [search, setSearch] = useState('')

  const directory = useMemo(() => {
    const list = []
    depotOwners.forEach((owner) => {
      (owner.depots || []).forEach((depot) => {
        list.push({
          ...depot,
          ownerId: owner.id,
          ownerName: getDepotOwnerDisplayName(owner),
          ownerAddress: owner.address,
          ownerStatus: owner.status,
          signatory: owner.signatory,
        })
      })
    })
    return list.sort((a, b) => (a.ownerName || '').localeCompare(b.ownerName || '') || (a.name || '').localeCompare(b.name || ''))
  }, [depotOwners])

  const filtered = useMemo(() => {
    if (!search.trim()) return directory
    const q = search.toLowerCase()
    return directory.filter(
      (d) =>
        (d.name || '').toLowerCase().includes(q) ||
        (d.code || '').toLowerCase().includes(q) ||
        (d.ownerName || '').toLowerCase().includes(q) ||
        (d.address || '').toLowerCase().includes(q)
    )
  }, [directory, search])

  const hasAuth = typeof window !== 'undefined' && localStorage.getItem('auth_token')

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50/80">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl overflow-hidden bg-white border border-gray-100 shadow-sm flex-shrink-0">
                <img src={coatOfArm} alt="PQAQC PRIMIS" className="w-full h-full object-contain" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900 tracking-tight">PQAQC PRIMIS</h1>
                <p className="text-xs text-gray-500">Depot Owners Portal</p>
              </div>
            </div>
            <nav className="flex items-center gap-3">
              {hasAuth ? (
                <button
                  onClick={() => navigate('/dashboard')}
                  className="flex items-center gap-2 px-4 py-2.5 bg-amber-500 text-white rounded-xl font-medium text-sm hover:bg-amber-600 shadow-lg shadow-amber-500/25 transition-all hover:-translate-y-0.5"
                >
                  <FaTachometerAlt /> Dashboard
                </button>
              ) : (
                <button
                  onClick={() => navigate('/login')}
                  className="flex items-center gap-2 px-4 py-2.5 bg-green-500 text-white rounded-xl font-medium text-sm hover:bg-green-600 shadow-lg shadow-green-500/25 transition-all hover:-translate-y-0.5"
                >
                  <FaSignInAlt /> Sign In
                </button>
              )}
            </nav>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative py-12 sm:py-16 lg:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-50/60 via-white to-green-50/40" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-amber-100 text-amber-600 mb-6">
              <FaWarehouse className="text-3xl" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              Depot Directory
            </h2>
            <p className="mt-3 text-lg text-gray-600">
              Browse all registered depots and their owners. Find locations, capacity, and operational status at a glance.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm">
              <span className="flex items-center gap-2 text-gray-600">
                <span className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center font-semibold text-gray-800">{directory.length}</span>
                Depots
              </span>
              <span className="flex items-center gap-2 text-gray-600">
                <span className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center font-semibold text-gray-800">{depotOwners.length}</span>
                Owners
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Search */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-4">
        <div className="relative">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by depot name, code, owner, or address..."
            className="w-full pl-12 pr-4 py-3.5 bg-white border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 shadow-sm transition-all"
          />
        </div>
      </section>

      {/* Directory */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">All depots</h3>

        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-12 text-center">
            <FaWarehouse className="mx-auto text-4xl text-gray-300 mb-4" />
            <p className="text-gray-600 font-medium">No depots match your search</p>
            <p className="text-sm text-gray-500 mt-1">Try a different search term</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {filtered.map((depot) => (
              <article
                key={`${depot.ownerId}-${depot.id}`}
                className="group bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-lg hover:border-amber-200/60 transition-all duration-200 flex flex-col"
              >
                <div className="p-5 sm:p-6 flex-1 flex flex-col">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center flex-shrink-0 group-hover:bg-amber-200/80 transition-colors">
                      <FaWarehouse className="text-amber-600 text-xl" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-gray-900 truncate">{depot.name}</h4>
                      <p className="text-xs font-mono text-amber-700 mt-0.5">{depot.code}</p>
                      <span
                        className={`inline-block mt-2 text-xs px-2 py-0.5 rounded-full border ${
                          depot.operationalStatus === 'operational'
                            ? 'bg-green-50 text-green-700 border-green-200'
                            : depot.operationalStatus === 'maintenance'
                            ? 'bg-amber-50 text-amber-700 border-amber-200'
                            : 'bg-gray-100 text-gray-600 border-gray-200'
                        }`}
                      >
                        {formatStatusLabel(depot.operationalStatus)}
                      </span>
                    </div>
                  </div>

                  {depot.address && (
                    <div className="mt-4 flex items-start gap-2 text-sm text-gray-600">
                      <FaMapMarkerAlt className="text-gray-400 mt-0.5 flex-shrink-0" />
                      <span className="line-clamp-2">{depot.address}</span>
                    </div>
                  )}

                  {depot.capacity && (
                    <p className="mt-2 text-sm text-gray-500">
                      Capacity: <span className="font-medium text-gray-700">{depot.capacity}</span>
                    </p>
                  )}

                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-2 text-sm">
                      <FaBuilding className="text-gray-400 flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="font-medium text-gray-900 truncate">{depot.ownerName}</p>
                        <p className="text-xs text-gray-500 truncate">{depot.signatory && depot.ownerName !== depot.signatory ? `Contact: ${depot.signatory}` : null}</p>
                        <span
                          className={`inline-block mt-1 text-xs px-1.5 py-0.5 rounded-full ${
                            depot.ownerStatus === DEPOT_OWNER_STATUS.ACTIVE ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-600'
                          }`}
                        >
                          {formatStatusLabel(depot.ownerStatus)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {hasAuth && (
                  <div className="px-5 sm:px-6 py-3 bg-gray-50/80 border-t border-gray-100">
                    <button
                      onClick={() => navigate(`/depot-owners/${depot.ownerId}`)}
                      className="w-full py-2 text-sm font-medium text-amber-700 hover:text-amber-800 hover:bg-amber-50 rounded-lg transition-colors"
                    >
                      View owner details →
                    </button>
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-white/80 py-6 mt-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-gray-500">
          <p>PQAQC PRIMIS · Depot Owners Portal · TurboFlux Network Solutions Ltd</p>
        </div>
      </footer>
    </div>
  )
}
