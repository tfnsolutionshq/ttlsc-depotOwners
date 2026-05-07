import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  FaArrowLeft,
  FaWarehouse,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFileAlt,
  FaExclamationTriangle,
  FaUser,
  FaBriefcase,
  FaPlus,
  FaEdit,
  FaTrash,
  FaUniversity,
  FaCalendar,
  FaTruck,
  FaClipboardList,
} from 'react-icons/fa'
import { useDepotOwners, DEPOT_OWNER_STATUS } from '../../context/DepotOwnersContext'
import { getDepotOwnerDisplayName } from '../../context/DepotOwnersContext'
import { formatDate, formatDateTime } from '../../utils/formatDate'
import SuspendModal from './SuspendModal'
import AddDepotModal from './AddDepotModal'
import EditDepotModal from './EditDepotModal'
import AddContactModal from './AddContactModal'
import DocumentRenewalModal from './DocumentRenewalModal'
import BankDetailsModal from './BankDetailsModal'
import EditDepotOwnerModal from './EditDepotOwnerModal'

function getStatusBadgeClass(status) {
  const map = {
    [DEPOT_OWNER_STATUS.ACTIVE]: 'bg-green-50 text-green-700 border-green-200',
    [DEPOT_OWNER_STATUS.SUSPENDED]: 'bg-amber-50 text-amber-700 border-amber-200',
    [DEPOT_OWNER_STATUS.EXPIRED]: 'bg-orange-50 text-orange-700 border-orange-200',
    [DEPOT_OWNER_STATUS.INACTIVE]: 'bg-gray-100 text-gray-600 border-gray-200',
  }
  return map[status] || 'bg-gray-100 text-gray-700 border-gray-200'
}

function formatStatusLabel(s) {
  return (s || '').replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}

export default function DepotOwnerDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const {
    getDepotOwnerById,
    getWaybillsByDepotIds,
    getLoadingByDepotIds,
    getAuditByDepotOwnerId,
    removeDepot,
    removeContact,
  } = useDepotOwners()
  const [activeModal, setActiveModal] = useState(null)
  const [editingDepot, setEditingDepot] = useState(null)

  const owner = getDepotOwnerById(id)
  const depotIds = (owner?.depots || []).map((d) => d.id)
  const waybills = owner ? getWaybillsByDepotIds(depotIds) : []
  const loading = owner ? getLoadingByDepotIds(depotIds) : []
  const auditEntries = getAuditByDepotOwnerId(id)

  if (!owner) {
    return (
      <div className="p-6">
        <div className="text-center text-gray-600">
          <p>Depot owner not found</p>
          <button onClick={() => navigate('/depot-owners')} className="mt-4 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600">
            Back to Depot Owners
          </button>
        </div>
      </div>
    )
  }

  const canSuspend = owner.status === DEPOT_OWNER_STATUS.ACTIVE

  const handleDeleteDepot = (depot) => {
    if (window.confirm(`Delete depot "${depot.name}"? This cannot be undone.`)) {
      removeDepot(owner.id, depot.id)
    }
  }

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center gap-4">
        <button onClick={() => navigate('/depot-owners')} className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-600">
          <FaArrowLeft />
        </button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-900">Depot Owner Details</h1>
          <p className="text-sm text-gray-500">Profile, depots, contacts, documents, loading control, and waybills</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {canSuspend && <button onClick={() => setActiveModal('suspend')} className="flex items-center gap-2 px-3 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 text-sm"><FaExclamationTriangle /> Suspend</button>}
          <button onClick={() => setActiveModal('editOwner')} className="flex items-center gap-2 px-3 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 text-sm"><FaEdit /> Edit owner</button>
        </div>
      </div>

      {/* Profile card */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-6">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="w-20 h-20 rounded-xl bg-amber-100 flex items-center justify-center flex-shrink-0">
            <FaWarehouse className="text-amber-600 text-3xl" />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-xl font-semibold text-gray-900">{getDepotOwnerDisplayName(owner)}</h2>
            <p className="text-sm text-gray-500">{owner.id} · Stakeholder: {owner.stakeholderId}</p>
            <div className="flex items-center gap-2 mt-1">
              <span className={`inline-block text-xs px-2 py-0.5 rounded-full border ${getStatusBadgeClass(owner.status)}`}>
                {formatStatusLabel(owner.status)}
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 border border-gray-200">
                {owner.type === 'person' ? 'Person' : 'Organisation'}
              </span>
            </div>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-gray-600">
            <span className="flex items-center gap-2"><FaMapMarkerAlt /> {owner.address}</span>
            {owner.type === 'organization' && <span className="flex items-center gap-2">Signatory: {owner.signatory}</span>}
            {owner.type === 'person' && owner.phone && <span className="flex items-center gap-2"><FaPhone /> {owner.phone}</span>}
            {owner.type === 'person' && owner.email && <span className="flex items-center gap-2"><FaEnvelope /> {owner.email}</span>}
          </div>
        </div>
      </div>

      {/* Organization + Depot owner profile */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {owner.type === 'organization' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Organisation (Base Stakeholder)</h3>
              <button onClick={() => setActiveModal('editOwner')} className="text-sm text-amber-600 hover:text-amber-700 font-medium">Edit</button>
            </div>
            <ul className="space-y-2 text-sm">
              <li><span className="text-gray-500">Registration:</span> {owner.registrationNumber}</li>
              <li><span className="text-gray-500">Tax ID:</span> {owner.taxId || '—'}</li>
              <li><span className="text-gray-500">Signatory:</span> {owner.signatory}</li>
            </ul>
          </div>
        )}
        {owner.type === 'person' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Owner (Person)</h3>
              <button onClick={() => setActiveModal('editOwner')} className="text-sm text-amber-600 hover:text-amber-700 font-medium">Edit</button>
            </div>
            <ul className="space-y-2 text-sm">
              <li><span className="text-gray-500">Name:</span> {owner.fullName}</li>
              {owner.phone && <li><span className="text-gray-500">Phone:</span> {owner.phone}</li>}
              {owner.email && <li><span className="text-gray-500">Email:</span> {owner.email}</li>}
              <li><span className="text-gray-500">Address:</span> {owner.address || '—'}</li>
            </ul>
          </div>
        )}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-4">Depot Owner Profile</h3>
          <ul className="space-y-2 text-sm">
            <li><span className="text-gray-500">Business reg. expiry:</span> {formatDate(owner.businessRegistrationExpiry)}</li>
            <li><span className="text-gray-500">Operating license expiry:</span> {formatDate(owner.operatingLicenseExpiry)}</li>
          </ul>
          <div className="mt-4 flex gap-2">
            <button onClick={() => setActiveModal('renewal')} className="text-sm text-green-600 hover:text-green-700 font-medium">Document renewal</button>
            <button onClick={() => setActiveModal('bank')} className="text-sm text-green-600 hover:text-green-700 font-medium">Bank / payment details</button>
          </div>
        </div>
      </div>

      {/* Depots */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide flex items-center gap-2"><FaWarehouse /> Depots</h3>
          <button onClick={() => setActiveModal('addDepot')} className="flex items-center gap-2 px-3 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 text-sm">
            <FaPlus /> Add depot
          </button>
        </div>
        <div className="space-y-3">
          {(owner.depots || []).map((depot) => (
            <div key={depot.id} className="flex items-center justify-between border border-gray-100 rounded-lg p-4 hover:bg-gray-50">
              <div>
                <p className="font-medium text-gray-900">{depot.name}</p>
                <p className="text-xs text-gray-500">{depot.code} · {depot.address}</p>
                <p className="text-xs text-gray-600 mt-1">Capacity: {depot.capacity || '—'} · Status: {formatStatusLabel(depot.operationalStatus)}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => { setEditingDepot(depot); setActiveModal('editDepot') }} className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg"><FaEdit /></button>
                <button onClick={() => handleDeleteDepot(depot)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg" title="Delete depot"><FaTrash /></button>
              </div>
            </div>
          ))}
          {(!owner.depots || owner.depots.length === 0) && <p className="text-sm text-gray-500">No depots. Add one to enable loading control and waybills.</p>}
        </div>
      </div>

      {/* Designated contacts */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide flex items-center gap-2"><FaUser /> Designated contacts</h3>
          <button onClick={() => setActiveModal('addContact')} className="flex items-center gap-2 px-3 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 text-sm">
            <FaPlus /> Add contact
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(owner.contacts || []).map((c) => (
            <div key={c.id} className="border border-gray-100 rounded-lg p-4 flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900">{c.name}</p>
                <p className="text-xs text-gray-500 flex items-center gap-1"><FaBriefcase /> {c.role || '—'}</p>
                <p className="text-xs text-gray-600 flex items-center gap-1"><FaPhone /> {c.phone}</p>
                <p className="text-xs text-gray-600 flex items-center gap-1"><FaEnvelope /> {c.email}</p>
              </div>
              <button onClick={() => removeContact(owner.id, c.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg text-xs"><FaTrash /></button>
            </div>
          ))}
          {(!owner.contacts || owner.contacts.length === 0) && <p className="text-sm text-gray-500 col-span-full">No designated contacts.</p>}
        </div>
      </div>

      {/* Documents */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
        <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-4 flex items-center gap-2"><FaFileAlt /> Documents</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {(owner.documents || []).map((doc, i) => (
            <div key={i} className="border border-gray-200 rounded-lg p-3">
              <p className="text-sm font-medium text-gray-800">{doc.label}</p>
              <p className="text-xs text-gray-500">Uploaded: {formatDate(doc.uploadedAt)}</p>
            </div>
          ))}
          {(!owner.documents || owner.documents.length === 0) && <p className="text-sm text-gray-500 col-span-full">No documents uploaded.</p>}
        </div>
      </div>

      {/* Bank details */}
      {owner.bankDetails && (owner.bankDetails.bankName || owner.bankDetails.accountNumber) && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-4 flex items-center gap-2"><FaUniversity /> Bank / Payment</h3>
          <p className="text-sm text-gray-700">{owner.bankDetails.bankName} · {owner.bankDetails.accountNumber} · {owner.bankDetails.accountName}</p>
        </div>
      )}

      {/* Status notes */}
      {owner.suspensionReason && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-4">Status notes</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li><span className="text-amber-600 font-medium">Suspension:</span> {owner.suspensionReason} {owner.suspensionEndDate && `(End: ${formatDate(owner.suspensionEndDate)})`}</li>
          </ul>
        </div>
      )}

      {/* Audit log */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
        <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-4">Audit log</h3>
        <div className="space-y-2 max-h-40 overflow-y-auto">
          {auditEntries.map((entry) => (
            <div key={entry.id} className="flex items-center justify-between text-sm border-b border-gray-50 pb-2">
              <span className="text-gray-700">{entry.action}</span>
              <span className="text-gray-500 text-xs">{formatDateTime(entry.at)}</span>
            </div>
          ))}
          {auditEntries.length === 0 && <p className="text-sm text-gray-500">No audit entries.</p>}
        </div>
      </div>

      {/* Waybills */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2"><FaClipboardList /> Waybills (by depot)</h3>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="bg-gray-50 border-b border-gray-100 p-4">
            <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
              <div className="text-xs font-medium text-gray-500 uppercase">Waybill</div>
              <div className="text-xs font-medium text-gray-500 uppercase">Date</div>
              <div className="text-xs font-medium text-gray-500 uppercase">Product</div>
              <div className="text-xs font-medium text-gray-500 uppercase">Quantity</div>
              <div className="text-xs font-medium text-gray-500 uppercase">Destination</div>
              <div className="text-xs font-medium text-gray-500 uppercase">Status</div>
            </div>
          </div>
          {waybills.length === 0 ? (
            <div className="text-center text-gray-600 text-sm py-8">No waybills for this depot owner.</div>
          ) : (
            waybills.map((w) => (
              <div key={w.id} className="bg-white border-b border-gray-100 p-4 hover:bg-gray-50">
                <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                  <div><p className="font-medium text-gray-900 text-sm">{w.waybillNumber}</p></div>
                  <div><p className="text-sm text-gray-800">{formatDate(w.date)}</p></div>
                  <div><p className="text-sm text-gray-800">{w.product}</p></div>
                  <div><p className="text-sm text-gray-800">{w.quantity}</p></div>
                  <div><p className="text-sm text-gray-800">{w.destination}</p></div>
                  <div>
                    <span className={`text-xs px-2 py-1 rounded-full border ${w.status === 'Completed' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-blue-50 text-blue-700 border-blue-200'}`}>{w.status}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Loading control */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2"><FaTruck /> Loading control</h3>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="bg-gray-50 border-b border-gray-100 p-4">
            <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
              <div className="text-xs font-medium text-gray-500 uppercase">Date / Time</div>
              <div className="text-xs font-medium text-gray-500 uppercase">Product</div>
              <div className="text-xs font-medium text-gray-500 uppercase">Quantity</div>
              <div className="text-xs font-medium text-gray-500 uppercase">Tanker</div>
              <div className="text-xs font-medium text-gray-500 uppercase">Status</div>
            </div>
          </div>
          {loading.length === 0 ? (
            <div className="text-center text-gray-600 text-sm py-8">No loading events for this depot owner.</div>
          ) : (
            loading.map((l) => (
              <div key={l.id} className="bg-white border-b border-gray-100 p-4 hover:bg-gray-50">
                <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                  <div><p className="text-sm text-gray-800">{formatDate(l.date)} {l.time}</p></div>
                  <div><p className="text-sm text-gray-800">{l.product}</p></div>
                  <div><p className="text-sm text-gray-800">{l.quantity}</p></div>
                  <div><p className="text-sm text-gray-800">{l.tanker}</p></div>
                  <div>
                    <span className={`text-xs px-2 py-1 rounded-full border ${l.status === 'Loaded' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-amber-50 text-amber-700 border-amber-200'}`}>{l.status}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Modals */}
      {activeModal === 'suspend' && <SuspendModal owner={owner} isOpen onClose={() => setActiveModal(null)} onSuccess={() => setActiveModal(null)} />}
      {activeModal === 'editOwner' && <EditDepotOwnerModal owner={owner} isOpen onClose={() => setActiveModal(null)} onSuccess={() => setActiveModal(null)} />}
      {activeModal === 'addDepot' && <AddDepotModal owner={owner} isOpen onClose={() => setActiveModal(null)} onSuccess={() => setActiveModal(null)} />}
      {activeModal === 'editDepot' && editingDepot && <EditDepotModal owner={owner} depot={editingDepot} isOpen onClose={() => { setActiveModal(null); setEditingDepot(null) }} onSuccess={() => { setActiveModal(null); setEditingDepot(null) }} />}
      {activeModal === 'addContact' && <AddContactModal owner={owner} isOpen onClose={() => setActiveModal(null)} onSuccess={() => setActiveModal(null)} />}
      {activeModal === 'renewal' && <DocumentRenewalModal owner={owner} isOpen onClose={() => setActiveModal(null)} onSuccess={() => setActiveModal(null)} />}
      {activeModal === 'bank' && <BankDetailsModal owner={owner} isOpen onClose={() => setActiveModal(null)} onSuccess={() => setActiveModal(null)} />}
    </div>
  )
}
