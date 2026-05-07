import React, { createContext, useContext, useState, useCallback } from 'react'

// Status constants – no verification flow; we register and manage directly
export const DEPOT_OWNER_STATUS = {
  ACTIVE: 'active',
  SUSPENDED: 'suspended',
  INACTIVE: 'inactive',
  EXPIRED: 'expired',
}

/** Owner type: person (individual) or organization (company) */
export const DEPOT_OWNER_TYPE = {
  PERSON: 'person',
  ORGANIZATION: 'organization',
}

/** Display name of depot owner: full name for person, legal name for organization */
export function getDepotOwnerDisplayName(owner) {
  if (!owner) return ''
  return owner.type === DEPOT_OWNER_TYPE.PERSON ? (owner.fullName || '') : (owner.legalName || '')
}

// Build initial depot owner records (base stakeholder + depot owner profile per doc Section 3.3)
function buildInitialDepotOwners() {
  return [
    {
      stakeholderId: 'STK-DO-001',
      id: 'DO-001',
      type: 'organization',
      // Base stakeholder (organization)
      legalName: 'Port Harcourt Petroleum Depots Ltd',
      registrationNumber: 'RC 123456',
      taxId: 'TIN-987654321',
      address: 'Trans Amadi Industrial Layout, Port Harcourt, Rivers State',
      signatory: 'Chidi Okonkwo',
      status: DEPOT_OWNER_STATUS.ACTIVE,
      createdAt: '2024-01-10',
      updatedAt: '2024-01-10',
      createdBy: 'admin',
      // Depot owner profile
      depots: [
        { id: 'DPT-001', code: 'PH-MAIN', name: 'Port Harcourt Main Depot', address: 'Trans Amadi, PH', capacity: '50,000,000 L', licenses: ['Storage License PH/2023/01'], operationalStatus: 'operational' },
        { id: 'DPT-002', code: 'PH-EAST', name: 'Port Harcourt East Depot', address: 'Eleme, PH', capacity: '30,000,000 L', licenses: ['Storage License PH/2023/02'], operationalStatus: 'operational' },
      ],
      businessRegistrationExpiry: '2025-06-30',
      operatingLicenseExpiry: '2025-12-31',
      documents: [
        { type: 'certificate_of_incorporation', label: 'Certificate of Incorporation', uploadedAt: '2024-01-05' },
        { type: 'depot_license', label: 'Depot License(s)', uploadedAt: '2024-01-05' },
        { type: 'operating_permit', label: 'Operating Permit', uploadedAt: '2024-01-05' },
      ],
      contacts: [
        { id: 'c1', name: 'Chidi Okonkwo', role: 'Managing Director', phone: '+234 802 111 2222', email: 'chidi@phdepots.com' },
        { id: 'c2', name: 'Amaka Nwosu', role: 'Operations Manager', phone: '+234 803 333 4444', email: 'amaka@phdepots.com' },
      ],
      bankDetails: { bankName: 'GTBank', accountNumber: '0123456789', accountName: 'Port Harcourt Petroleum Depots Ltd' },
      suspensionReason: null,
      suspensionEndDate: null,
    },
    {
      stakeholderId: 'STK-DO-002',
      id: 'DO-002',
      type: 'organization',
      legalName: 'Warri Central Storage Ltd',
      registrationNumber: 'RC 234567',
      taxId: 'TIN-112233445',
      address: 'Warri Refinery Road, Warri, Delta State',
      signatory: 'Emmanuel Efe',
      status: DEPOT_OWNER_STATUS.ACTIVE,
      createdAt: '2024-02-15',
      updatedAt: '2024-02-15',
      createdBy: 'admin',
      depots: [
        { id: 'DPT-003', code: 'WAR-CENT', name: 'Warri Central Depot', address: 'Refinery Road, Warri', capacity: '45,000,000 L', licenses: ['Storage License DL/2023/01'], operationalStatus: 'operational' },
      ],
      businessRegistrationExpiry: '2025-08-20',
      operatingLicenseExpiry: '2025-11-15',
      documents: [
        { type: 'certificate_of_incorporation', label: 'Certificate of Incorporation', uploadedAt: '2024-02-10' },
        { type: 'depot_license', label: 'Depot License(s)', uploadedAt: '2024-02-10' },
        { type: 'operating_permit', label: 'Operating Permit', uploadedAt: '2024-02-10' },
      ],
      contacts: [
        { id: 'c3', name: 'Emmanuel Efe', role: 'CEO', phone: '+234 804 555 6666', email: 'emmanuel@warricentral.com' },
      ],
      bankDetails: null,
      suspensionReason: null,
      suspensionEndDate: null,
    },
    {
      stakeholderId: 'STK-DO-003',
      id: 'DO-003',
      type: 'organization',
      legalName: 'Lagos Mega Depots Inc',
      registrationNumber: 'RC 345678',
      taxId: 'TIN-554433221',
      address: 'Apapa, Lagos',
      signatory: 'Folake Adeyemi',
      status: DEPOT_OWNER_STATUS.ACTIVE,
      createdAt: '2024-03-01',
      updatedAt: '2024-03-01',
      createdBy: 'admin',
      depots: [
        { id: 'DPT-004', code: 'LAG-APA', name: 'Apapa Depot', address: 'Apapa Wharf, Lagos', capacity: '60,000,000 L', licenses: [], operationalStatus: 'operational' },
      ],
      businessRegistrationExpiry: '2025-09-01',
      operatingLicenseExpiry: null,
      documents: [
        { type: 'certificate_of_incorporation', label: 'Certificate of Incorporation', uploadedAt: '2024-03-01' },
        { type: 'depot_license', label: 'Depot License(s)', uploadedAt: '2024-03-01' },
      ],
      contacts: [
        { id: 'c4', name: 'Folake Adeyemi', role: 'Director', phone: '+234 805 777 8888', email: 'folake@lagosmega.com' },
      ],
      bankDetails: null,
      suspensionReason: null,
      suspensionEndDate: null,
    },
    {
      stakeholderId: 'STK-DO-004',
      id: 'DO-004',
      type: 'organization',
      legalName: 'Abuja Northern Depots',
      registrationNumber: 'RC 456789',
      taxId: 'TIN-998877665',
      address: 'Kubwa, Abuja',
      signatory: 'Ibrahim Musa',
      status: DEPOT_OWNER_STATUS.SUSPENDED,
      createdAt: '2024-04-01',
      updatedAt: '2024-05-15',
      createdBy: 'admin',
      depots: [
        { id: 'DPT-005', code: 'ABJ-KUB', name: 'Kubwa Depot', address: 'Kubwa, Abuja', capacity: '20,000,000 L', licenses: ['Storage License ABJ/2023/01'], operationalStatus: 'suspended' },
      ],
      businessRegistrationExpiry: '2025-07-01',
      operatingLicenseExpiry: '2025-06-01',
      documents: [],
      contacts: [{ id: 'c5', name: 'Ibrahim Musa', role: 'Manager', phone: '+234 806 999 0000', email: 'ibrahim@abujadepots.com' }],
      bankDetails: null,
      suspensionReason: 'Temporary suspension pending compliance review.',
      suspensionEndDate: '2024-08-01',
    },
    {
      stakeholderId: 'STK-DO-005',
      id: 'DO-005',
      type: 'person',
      fullName: 'Alabi Ogunleye',
      phone: '+234 807 123 4567',
      email: 'alabi.ogunleye@email.com',
      address: '12 Industrial Road, Ibadan, Oyo State',
      status: DEPOT_OWNER_STATUS.ACTIVE,
      createdAt: '2024-05-01',
      updatedAt: '2024-05-01',
      createdBy: 'admin',
      depots: [
        { id: 'DPT-006', code: 'IBD-01', name: 'Ibadan Private Depot', address: 'Industrial Road, Ibadan', capacity: '10,000,000 L', licenses: [], operationalStatus: 'operational' },
      ],
      businessRegistrationExpiry: null,
      operatingLicenseExpiry: null,
      documents: [],
      contacts: [{ id: 'c6', name: 'Alabi Ogunleye', role: 'Owner', phone: '+234 807 123 4567', email: 'alabi.ogunleye@email.com' }],
      bankDetails: null,
      suspensionReason: null,
      suspensionEndDate: null,
    },
  ]
}

// Waybills filtered by depot (for depot owner views)
const WAYBILLS_BY_DEPOT = {
  'DPT-001': [
    { id: 'WB-001', date: '2024-03-01', product: 'Premium Motor Spirit', quantity: '33,000 L', destination: 'GRA Station', status: 'Completed', waybillNumber: 'WB-PH-2024-001' },
    { id: 'WB-002', date: '2024-03-02', product: 'Automotive Gas Oil', quantity: '33,000 L', destination: 'Mile 1 Station', status: 'Completed', waybillNumber: 'WB-PH-2024-002' },
  ],
  'DPT-002': [
    { id: 'WB-003', date: '2024-03-01', product: 'Premium Motor Spirit', quantity: '33,000 L', destination: 'Trans Amadi Station', status: 'Completed', waybillNumber: 'WB-PH-E-2024-001' },
  ],
  'DPT-003': [
    { id: 'WB-004', date: '2024-03-03', product: 'Dual Purpose Kerosene', quantity: '33,000 L', destination: 'Warri Main Station', status: 'In transit', waybillNumber: 'WB-WAR-2024-001' },
  ],
  'DPT-004': [],
  'DPT-005': [],
  'DPT-006': [],
}

// Loading events at depots
const LOADING_BY_DEPOT = {
  'DPT-001': [
    { id: 'LD-001', date: '2024-03-01', product: 'PMS', quantity: '33,000 L', tanker: 'TRK-2045', status: 'Loaded', time: '08:30' },
    { id: 'LD-002', date: '2024-03-02', product: 'AGO', quantity: '33,000 L', tanker: 'TRK-3012', status: 'Loaded', time: '09:15' },
  ],
  'DPT-002': [{ id: 'LD-003', date: '2024-03-01', product: 'PMS', quantity: '33,000 L', tanker: 'TRK-4567', status: 'Loaded', time: '10:00' }],
  'DPT-003': [{ id: 'LD-004', date: '2024-03-03', product: 'DPK', quantity: '33,000 L', tanker: 'TRK-5678', status: 'Loading', time: '07:45' }],
  'DPT-004': [],
  'DPT-005': [],
  'DPT-006': [],
}

function buildInitialAuditLog() {
  return [
    { id: 1, depotOwnerId: 'DO-004', action: 'suspended', by: 'admin', at: '2024-05-15T10:00:00Z', reason: 'Temporary suspension pending compliance review.' },
  ]
}

const DepotOwnersContext = createContext(null)

export function DepotOwnersProvider({ children }) {
  const [depotOwners, setDepotOwners] = useState(buildInitialDepotOwners)
  const [auditLog, setAuditLog] = useState(buildInitialAuditLog)

  const getDepotOwnerById = useCallback(
    (id) => depotOwners.find((d) => d.id === id) || null,
    [depotOwners]
  )

  const getWaybillsByDepotIds = useCallback((depotIds) => {
    const ids = Array.isArray(depotIds) ? depotIds : [depotIds]
    const waybills = []
    ids.forEach((depotId) => {
      (WAYBILLS_BY_DEPOT[depotId] || []).forEach((w) => waybills.push({ ...w, depotId }))
    })
    return waybills.sort((a, b) => new Date(b.date) - new Date(a.date))
  }, [])

  const getLoadingByDepotIds = useCallback((depotIds) => {
    const ids = Array.isArray(depotIds) ? depotIds : [depotIds]
    const loading = []
    ids.forEach((depotId) => {
      (LOADING_BY_DEPOT[depotId] || []).forEach((l) => loading.push({ ...l, depotId }))
    })
    return loading.sort((a, b) => new Date(b.date) - new Date(a.date))
  }, [])

  const updateDepotOwner = useCallback((id, updates) => {
    setDepotOwners((prev) =>
      prev.map((d) => (d.id === id ? { ...d, ...updates, updatedAt: new Date().toISOString().split('T')[0] } : d))
    )
  }, [])

  const addDepotOwner = useCallback((owner) => {
    const newId = `DO-00${depotOwners.length + 1}`
    const stakeholderId = `STK-DO-00${depotOwners.length + 1}`
    const newOwner = {
      ...owner,
      id: newId,
      stakeholderId,
      status: owner.status || DEPOT_OWNER_STATUS.ACTIVE,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      createdBy: 'admin',
      depots: owner.depots || [],
      documents: owner.documents || [],
      contacts: owner.contacts || [],
      bankDetails: owner.bankDetails || null,
      suspensionReason: null,
      suspensionEndDate: null,
    }
    setDepotOwners((prev) => [...prev, newOwner])
    return newOwner
  }, [depotOwners.length])

  const addDepotToOwner = useCallback((ownerId, depot) => {
    const newDepot = {
      ...depot,
      id: depot.id || `DPT-${Date.now()}`,
    }
    setDepotOwners((prev) =>
      prev.map((d) =>
        d.id === ownerId ? { ...d, depots: [...(d.depots || []), newDepot], updatedAt: new Date().toISOString().split('T')[0] } : d
      )
    )
    return newDepot
  }, [])

  const updateDepot = useCallback((ownerId, depotId, updates) => {
    setDepotOwners((prev) =>
      prev.map((d) =>
        d.id === ownerId
          ? {
              ...d,
              depots: (d.depots || []).map((dep) => (dep.id === depotId ? { ...dep, ...updates } : dep)),
              updatedAt: new Date().toISOString().split('T')[0],
            }
          : d
      )
    )
  }, [])

  const removeDepot = useCallback((ownerId, depotId) => {
    setDepotOwners((prev) =>
      prev.map((d) =>
        d.id === ownerId ? { ...d, depots: (d.depots || []).filter((dep) => dep.id !== depotId), updatedAt: new Date().toISOString().split('T')[0] } : d
      )
    )
  }, [])

  const addContact = useCallback((ownerId, contact) => {
    const newContact = { ...contact, id: contact.id || `c-${Date.now()}` }
    setDepotOwners((prev) =>
      prev.map((d) =>
        d.id === ownerId ? { ...d, contacts: [...(d.contacts || []), newContact], updatedAt: new Date().toISOString().split('T')[0] } : d
      )
    )
    return newContact
  }, [])

  const updateContact = useCallback((ownerId, contactId, updates) => {
    setDepotOwners((prev) =>
      prev.map((d) =>
        d.id === ownerId
          ? {
              ...d,
              contacts: (d.contacts || []).map((c) => (c.id === contactId ? { ...c, ...updates } : c)),
              updatedAt: new Date().toISOString().split('T')[0],
            }
          : d
      )
    )
  }, [])

  const removeContact = useCallback((ownerId, contactId) => {
    setDepotOwners((prev) =>
      prev.map((d) =>
        d.id === ownerId ? { ...d, contacts: (d.contacts || []).filter((c) => c.id !== contactId), updatedAt: new Date().toISOString().split('T')[0] } : d
      )
    )
  }, [])

  const addAuditEntry = useCallback((entry) => {
    const newEntry = { id: auditLog.length + 1, ...entry, at: new Date().toISOString() }
    setAuditLog((prev) => [...prev, newEntry])
  }, [auditLog.length])

  const getAuditByDepotOwnerId = useCallback(
    (depotOwnerId) => auditLog.filter((e) => e.depotOwnerId === depotOwnerId).sort((a, b) => new Date(b.at) - new Date(a.at)),
    [auditLog]
  )

  const value = {
    depotOwners,
    setDepotOwners,
    getDepotOwnerById,
    getWaybillsByDepotIds,
    getLoadingByDepotIds,
    updateDepotOwner,
    addDepotOwner,
    addDepotToOwner,
    updateDepot,
    removeDepot,
    addContact,
    updateContact,
    removeContact,
    auditLog,
    addAuditEntry,
    getAuditByDepotOwnerId,
    DEPOT_OWNER_STATUS,
  }

  return <DepotOwnersContext.Provider value={value}>{children}</DepotOwnersContext.Provider>
}

export function useDepotOwners() {
  const ctx = useContext(DepotOwnersContext)
  if (!ctx) throw new Error('useDepotOwners must be used within DepotOwnersProvider')
  return ctx
}
