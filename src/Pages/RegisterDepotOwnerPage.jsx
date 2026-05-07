import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  FaBuilding,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaIdCard,
  FaArrowLeft,
  FaCheck,
  FaUpload,
  FaFileAlt,
  FaWarehouse,
  FaUser,
  FaBriefcase,
} from 'react-icons/fa'
import DashboardLayout from '../Components/DashboardLayout/DashboardLayout'
import { useDepotOwners, DEPOT_OWNER_STATUS } from '../context/DepotOwnersContext'
import { formatDate } from '../utils/formatDate'

const DOC_TYPES = [
  { id: 'certificate_of_incorporation', label: 'Certificate of Incorporation', description: 'Official business registration' },
  { id: 'depot_license', label: 'Depot License(s)', description: 'Storage/depot license' },
  { id: 'operating_permit', label: 'Operating Permit', description: 'Operating permit' },
]

const STEPS = [
  { num: 1, title: 'Owner type & name', short: 'Owner' },
  { num: 2, title: 'Depots', short: 'Depots' },
  { num: 3, title: 'Documents & contacts', short: 'Documents' },
]

const INITIAL_FORM = {
  type: 'organization',
  fullName: '',
  legalName: '',
  registrationNumber: '',
  taxId: '',
  address: '',
  signatory: '',
  phone: '',
  email: '',
  businessRegistrationExpiry: '',
  operatingLicenseExpiry: '',
  depots: [],
  contacts: [],
  documents: [],
}

const inputBase =
  'w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all'

export default function RegisterDepotOwnerPage() {
  const navigate = useNavigate()
  const { addDepotOwner } = useDepotOwners()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [documentUploads, setDocumentUploads] = useState({})
  const [depotForm, setDepotForm] = useState({ code: '', name: '', address: '', capacity: '', licenses: '' })
  const [contactForm, setContactForm] = useState({ name: '', role: '', phone: '', email: '' })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const addDepot = () => {
    if (!depotForm.code || !depotForm.name || !depotForm.address) return
    const licenses = depotForm.licenses ? depotForm.licenses.split(',').map((s) => s.trim()).filter(Boolean) : []
    setFormData((prev) => ({
      ...prev,
      depots: [...(prev.depots || []), { id: `d-${Date.now()}`, code: depotForm.code, name: depotForm.name, address: depotForm.address, capacity: depotForm.capacity, licenses, operationalStatus: 'pending_approval' }],
    }))
    setDepotForm({ code: '', name: '', address: '', capacity: '', licenses: '' })
  }

  const removeDepot = (depotId) => {
    setFormData((prev) => ({ ...prev, depots: (prev.depots || []).filter((d) => d.id !== depotId) }))
  }

  const addContact = () => {
    if (!contactForm.name || !contactForm.phone || !contactForm.email) return
    setFormData((prev) => ({
      ...prev,
      contacts: [...(prev.contacts || []), { id: `c-${Date.now()}`, ...contactForm }],
    }))
    setContactForm({ name: '', role: '', phone: '', email: '' })
  }

  const removeContact = (contactId) => {
    setFormData((prev) => ({ ...prev, contacts: (prev.contacts || []).filter((c) => c.id !== contactId) }))
  }

  const handleDocUpload = (docType, e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const uploadedAt = new Date().toISOString().split('T')[0]
    setDocumentUploads((prev) => ({ ...prev, [docType]: { fileName: file.name, uploadedAt } }))
    setFormData((prev) => ({
      ...prev,
      documents: [
        ...(prev.documents || []).filter((d) => d.type !== docType),
        { type: docType, label: DOC_TYPES.find((x) => x.id === docType)?.label || docType, uploadedAt },
      ],
    }))
  }

  const removeDocument = (docType) => {
    setDocumentUploads((prev) => {
      const next = { ...prev }
      delete next[docType]
      return next
    })
    setFormData((prev) => ({ ...prev, documents: (prev.documents || []).filter((d) => d.type !== docType) }))
  }

  const goNext = (e) => {
    e?.preventDefault()
    setStep((s) => Math.min(3, s + 1))
  }

  const goBack = () => setStep((s) => Math.max(1, s - 1))

  const handleSubmit = (e) => {
    e.preventDefault()
    const owner = {
      ...formData,
      status: DEPOT_OWNER_STATUS.ACTIVE,
    }
    const newOwner = addDepotOwner(owner)
    navigate(`/depot-owners/${newOwner.id}`)
  }

  const canProceedStep1 = formData.type === 'person'
    ? (formData.fullName && formData.address)
    : (formData.legalName && formData.registrationNumber && formData.address && formData.signatory)
  const canProceedStep2 = (formData.depots || []).length > 0

  return (
    <DashboardLayout activeMenuItem="depot-owners">
      <div className="min-h-full bg-gradient-to-b from-gray-50/80 to-white">
        <div className="p-6 lg:p-8 w-full">
          <div className="mb-8">
            <button
              type="button"
              onClick={() => (step > 1 ? goBack() : navigate('/depot-owners'))}
              className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900 mb-4 transition-colors"
            >
              <FaArrowLeft className="text-xs" />
              {step > 1 ? 'Back' : 'Back to Depot Owners'}
            </button>
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 tracking-tight">Register Depot Owner</h1>
            <p className="mt-1 text-gray-500">Complete the steps below to onboard a depot owner. All fields marked with * are required.</p>
          </div>

          <div className="mb-8">
            <div className="flex items-center justify-between">
              {STEPS.map((s, i) => (
                <React.Fragment key={s.num}>
                  <button
                    type="button"
                    onClick={() => setStep(s.num)}
                    className={`flex flex-col items-center gap-2 group ${step === s.num ? 'cursor-default' : 'cursor-pointer'}`}
                  >
                    <span
                      className={`flex items-center justify-center w-10 h-10 rounded-full text-sm font-semibold transition-all ${
                        step === s.num ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/30' : step > s.num ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-400 group-hover:bg-gray-200'
                      }`}
                    >
                      {step > s.num ? <FaCheck className="text-xs" /> : s.num}
                    </span>
                    <span className={`text-xs font-medium hidden sm:block ${step === s.num ? 'text-amber-600' : 'text-gray-500'}`}>{s.short}</span>
                  </button>
                  {i < STEPS.length - 1 && <div className={`flex-1 h-1 mx-1 rounded-full transition-colors ${step > s.num ? 'bg-amber-200' : 'bg-gray-200'}`} />}
                </React.Fragment>
              ))}
            </div>
            <p className="text-center text-sm text-gray-500 mt-3 sm:hidden">Step {step} of 3: {STEPS[step - 1].title}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {step === 1 && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="px-6 py-4 bg-gray-50/80 border-b border-gray-100">
                  <h2 className="text-base font-semibold text-gray-900">Owner type & name</h2>
                  <p className="text-sm text-gray-500 mt-0.5">Is the depot owner a person (individual) or an organisation? Enter the owner&apos;s name.</p>
                </div>
                <div className="p-6 space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Owner type *</label>
                    <div className="flex gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="type"
                          value="person"
                          checked={formData.type === 'person'}
                          onChange={(e) => setFormData((prev) => ({ ...prev, type: e.target.value }))}
                          className="rounded-full border-gray-300 text-amber-500 focus:ring-amber-500"
                        />
                        <span className="text-sm font-medium text-gray-800">Person (individual)</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="type"
                          value="organization"
                          checked={formData.type === 'organization'}
                          onChange={(e) => setFormData((prev) => ({ ...prev, type: e.target.value }))}
                          className="rounded-full border-gray-300 text-amber-500 focus:ring-amber-500"
                        />
                        <span className="text-sm font-medium text-gray-800">Organisation (company)</span>
                      </label>
                    </div>
                  </div>

                  {formData.type === 'person' ? (
                    <>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Full name of owner *</label>
                        <div className="relative">
                          <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                          <input type="text" name="fullName" required value={formData.fullName} onChange={handleChange} className={inputBase} placeholder="Full name of the depot owner" />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone</label>
                          <div className="relative">
                            <FaPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className={inputBase} placeholder="+234 800 000 0000" />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                          <div className="relative">
                            <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input type="email" name="email" value={formData.email} onChange={handleChange} className={inputBase} placeholder="email@example.com" />
                          </div>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Address *</label>
                        <div className="relative">
                          <FaMapMarkerAlt className="absolute left-4 top-4 text-gray-400" />
                          <textarea name="address" required value={formData.address} onChange={handleChange} rows={2} className={inputBase + ' resize-none'} placeholder="Full address" />
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Legal name of organisation *</label>
                        <div className="relative">
                          <FaBuilding className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                          <input type="text" name="legalName" required value={formData.legalName} onChange={handleChange} className={inputBase} placeholder="Legal name as registered" />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1.5">Registration number *</label>
                          <div className="relative">
                            <FaIdCard className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input type="text" name="registrationNumber" required value={formData.registrationNumber} onChange={handleChange} className={inputBase} placeholder="e.g. RC 123456" />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1.5">Tax ID</label>
                          <input type="text" name="taxId" value={formData.taxId} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-amber-500/50" placeholder="e.g. TIN-123456" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Address *</label>
                        <div className="relative">
                          <FaMapMarkerAlt className="absolute left-4 top-4 text-gray-400" />
                          <textarea name="address" required value={formData.address} onChange={handleChange} rows={2} className={inputBase + ' resize-none'} placeholder="Full address" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Signatory *</label>
                        <input type="text" name="signatory" required value={formData.signatory} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-amber-500/50" placeholder="Full name of signatory" />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1.5">Business registration expiry</label>
                          <input type="date" name="businessRegistrationExpiry" value={formData.businessRegistrationExpiry} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-amber-500/50" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1.5">Operating license expiry</label>
                          <input type="date" name="operatingLicenseExpiry" value={formData.operatingLicenseExpiry} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-amber-500/50" />
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="px-6 py-4 bg-gray-50/80 border-b border-gray-100">
                  <h2 className="text-base font-semibold text-gray-900">Depots</h2>
                  <p className="text-sm text-gray-500 mt-0.5">Add at least one depot (code, name, address, capacity, licenses)</p>
                </div>
                <div className="p-6 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Depot code</label>
                      <input type="text" value={depotForm.code} onChange={(e) => setDepotForm((p) => ({ ...p, code: e.target.value }))} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm" placeholder="e.g. PH-MAIN" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Depot name</label>
                      <input type="text" value={depotForm.name} onChange={(e) => setDepotForm((p) => ({ ...p, name: e.target.value }))} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm" placeholder="Depot name" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Address</label>
                    <input type="text" value={depotForm.address} onChange={(e) => setDepotForm((p) => ({ ...p, address: e.target.value }))} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm" placeholder="Full address" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Capacity</label>
                      <input type="text" value={depotForm.capacity} onChange={(e) => setDepotForm((p) => ({ ...p, capacity: e.target.value }))} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm" placeholder="e.g. 50,000,000 L" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Licenses (comma-separated)</label>
                      <input type="text" value={depotForm.licenses} onChange={(e) => setDepotForm((p) => ({ ...p, licenses: e.target.value }))} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm" placeholder="License 1, License 2" />
                    </div>
                  </div>
                  <button type="button" onClick={addDepot} className="flex items-center gap-2 px-4 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 text-sm">
                    <FaWarehouse /> Add depot
                  </button>
                  <ul className="space-y-2 border-t border-gray-100 pt-4">
                    {(formData.depots || []).map((d) => (
                      <li key={d.id} className="flex items-center justify-between py-2 border-b border-gray-50">
                        <span className="text-sm font-medium">{d.name}</span>
                        <button type="button" onClick={() => removeDepot(d.id)} className="text-red-600 text-xs hover:underline">Remove</button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="px-6 py-4 bg-gray-50/80 border-b border-gray-100">
                  <h2 className="text-base font-semibold text-gray-900">Documents & contacts</h2>
                  <p className="text-sm text-gray-500 mt-0.5">Upload documents and add designated contacts</p>
                </div>
                <div className="p-6 space-y-6">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-700 mb-3">Document upload</h3>
                    {DOC_TYPES.map((doc) => (
                      <div key={doc.id} className="rounded-xl border border-gray-200 overflow-hidden mb-3">
                        {!documentUploads[doc.id] ? (
                          <label className="flex flex-col items-center justify-center gap-3 p-6 cursor-pointer bg-gray-50 hover:bg-amber-50/50 border-2 border-dashed border-gray-200 hover:border-amber-300 transition-all group">
                            <FaUpload className="text-gray-400 group-hover:text-amber-500 text-xl" />
                            <div className="text-center">
                              <p className="text-sm font-medium text-gray-700">{doc.label}</p>
                              <p className="text-xs text-gray-500">{doc.description}</p>
                            </div>
                            <input type="file" accept="image/*,.pdf" className="hidden" onChange={(e) => handleDocUpload(doc.id, e)} />
                          </label>
                        ) : (
                          <div className="flex items-center gap-4 p-4 bg-white">
                            <div className="w-12 h-12 rounded-xl border border-gray-200 bg-gray-50 flex items-center justify-center shrink-0">
                              <FaFileAlt className="text-gray-400" />
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-medium text-gray-800">{documentUploads[doc.id].fileName}</p>
                              <p className="text-xs text-gray-500">Uploaded {formatDate(documentUploads[doc.id].uploadedAt)}</p>
                              <button type="button" onClick={() => removeDocument(doc.id)} className="mt-1 text-xs text-red-600 hover:underline">Remove</button>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-700 mb-3">Designated contacts</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                      <input type="text" value={contactForm.name} onChange={(e) => setContactForm((p) => ({ ...p, name: e.target.value }))} className="px-3 py-2 border border-gray-200 rounded-lg text-sm" placeholder="Name" />
                      <input type="text" value={contactForm.role} onChange={(e) => setContactForm((p) => ({ ...p, role: e.target.value }))} className="px-3 py-2 border border-gray-200 rounded-lg text-sm" placeholder="Role" />
                      <input type="tel" value={contactForm.phone} onChange={(e) => setContactForm((p) => ({ ...p, phone: e.target.value }))} className="px-3 py-2 border border-gray-200 rounded-lg text-sm" placeholder="Phone" />
                      <input type="email" value={contactForm.email} onChange={(e) => setContactForm((p) => ({ ...p, email: e.target.value }))} className="px-3 py-2 border border-gray-200 rounded-lg text-sm" placeholder="Email" />
                    </div>
                    <button type="button" onClick={addContact} className="flex items-center gap-2 px-4 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 text-sm">
                      <FaUser /> Add contact
                    </button>
                    <ul className="mt-3 space-y-2">
                      {(formData.contacts || []).map((c) => (
                        <li key={c.id} className="flex items-center justify-between py-2 text-sm">
                          <span>{c.name} · {c.role || '—'} · {c.email}</span>
                          <button type="button" onClick={() => removeContact(c.id)} className="text-red-600 text-xs hover:underline">Remove</button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            <div className="flex flex-col-reverse sm:flex-row gap-3 sm:items-center sm:justify-between pt-2">
              <div>
                {step > 1 ? (
                  <button type="button" onClick={goBack} className="px-5 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-xl hover:bg-gray-50">
                    Back
                  </button>
                ) : (
                  <button type="button" onClick={() => navigate('/depot-owners')} className="px-5 py-2.5 text-sm font-medium text-gray-600 hover:text-gray-900">
                    Cancel
                  </button>
                )}
              </div>
              <div className="flex justify-end">
                {step < 3 ? (
                  <button
                    type="button"
                    onClick={goNext}
                    disabled={(step === 1 && !canProceedStep1) || (step === 2 && !canProceedStep2)}
                    className="px-6 py-2.5 bg-amber-500 text-white text-sm font-semibold rounded-xl hover:bg-amber-600 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-amber-500/25 flex items-center gap-2"
                  >
                    Continue
                    <FaArrowLeft className="rotate-180 text-xs" />
                  </button>
                ) : (
                  <button type="submit" className="px-6 py-2.5 bg-amber-500 text-white text-sm font-semibold rounded-xl hover:bg-amber-600 shadow-lg shadow-amber-500/25 flex items-center gap-2">
                    <FaCheck />
                    Submit & register
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  )
}
