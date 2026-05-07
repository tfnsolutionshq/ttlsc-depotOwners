import Administration from "../Components/Administration/Administration"
import DashboardLayout from "../Components/DashboardLayout/DashboardLayout"

function Administrations() {
  return (
    <DashboardLayout activeMenuItem="administration">
      <Administration />
    </DashboardLayout>
  )
}

export default Administrations