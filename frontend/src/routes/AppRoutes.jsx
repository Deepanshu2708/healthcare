import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Landing from "../pages/Landing";
import Login from "../pages/Login";
import Register from "../pages/Register";
import PatientDashboard from "../pages/PatientDashboard";
import DoctorDashboard from "../pages/DoctorDashboard";
import HospitalDashboard from "../pages/HospitalDashboard";
import NotFound from "../pages/NotFound";

const AppRoutes = () => {
  return (
    <div>
          <BrowserRouter>
              <Routes>
                  <Route path="/" element={<Landing/>} />
                  <Route path="/login" element={<Login/>} />
                  <Route path="/register" element={<Register/>} />
                  <Route path="/patient-dashboard" element={<PatientDashboard/>} />
                  <Route path="/doctor-dashboard" element={<DoctorDashboard/>} />
                  <Route path="/hospital-dashboard" element={<HospitalDashboard/>} />
                  <Route path="*" element={<NotFound/>} />
          </Routes>
          </BrowserRouter>
    </div>
  )
}

export default AppRoutes
