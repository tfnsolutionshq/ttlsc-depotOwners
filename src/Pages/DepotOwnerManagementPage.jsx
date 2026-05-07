import React from 'react'
import DashboardLayout from '../Components/DashboardLayout/DashboardLayout'
import DepotOwnerManagement from '../Components/DepotOwnerManagement/DepotOwnerManagement'

export default function DepotOwnerManagementPage() {
  return (
    <DashboardLayout activeMenuItem="depot-owners">
      <DepotOwnerManagement />
    </DashboardLayout>
  )
}
