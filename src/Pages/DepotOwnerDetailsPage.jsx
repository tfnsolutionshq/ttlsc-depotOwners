import React from 'react'
import DashboardLayout from '../Components/DashboardLayout/DashboardLayout'
import DepotOwnerDetails from '../Components/DepotOwnerManagement/DepotOwnerDetails'

export default function DepotOwnerDetailsPage() {
  return (
    <DashboardLayout activeMenuItem="depot-owners">
      <DepotOwnerDetails />
    </DashboardLayout>
  )
}
