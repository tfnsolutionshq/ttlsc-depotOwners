import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Login from './Pages/login'
import TwoFactor from './Components/Authentication/2fa'
import LandingPage from './Pages/LandingPage'
import DashboardPage from './Pages/DashboardPage'
import DepotOwnerManagementPage from './Pages/DepotOwnerManagementPage'
import DepotOwnerDetailsPage from './Pages/DepotOwnerDetailsPage'
import RegisterDepotOwnerPage from './Pages/RegisterDepotOwnerPage'
import DepotsPage from './Pages/DepotsPage'
import LoadingControlPage from './Pages/LoadingControlPage'
import WaybillsPage from './Pages/WaybillsPage'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/2fa" element={<TwoFactor />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/depot-owners" element={<DepotOwnerManagementPage />} />
        <Route path="/depot-owners/register" element={<RegisterDepotOwnerPage />} />
        <Route path="/depot-owners/:id" element={<DepotOwnerDetailsPage />} />
        <Route path="/depots" element={<DepotsPage />} />
        <Route path="/loading-control" element={<LoadingControlPage />} />
        <Route path="/waybills" element={<WaybillsPage />} />
      </Routes>
    </Router>
  )
}

export default App
