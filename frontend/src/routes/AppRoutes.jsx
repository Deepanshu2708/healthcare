import { Routes, Route } from "react-router-dom";

import PublicLayout from "../layouts/PublicLayout";
import DashboardLayout from "../layouts/DashboardLayout";

import Landing from "../pages/Landing";
import Login from "../pages/Login";
import Register from "../pages/Register";
import About from "../pages/About";
import Contact from "../pages/Contact";
import ForgotPassword from "../pages/ForgotPassword";

import PatientDashboard from "../pages/PatientDashboard";
import DoctorDashboard from "../pages/DoctorDashboard";
import HospitalDashboard from "../pages/HospitalDashboard";
import DashboardPlaceholder from "../pages/dashboard/DashboardPlaceholder";

import NotFound from "../pages/NotFound";
import RoleBasedRoute from "./RoleBasedRoute";
import ResetPassword from "../pages/ResetPassword";
import SuperAdminDashboard from "../pages/SuperAdminDashboard";
import ApprovedUsers from "../pages/ApprovedUsers";

import DoctorProfile from "../pages/doctor/DoctorProfile";
import Doctors from "../pages/Doctors";
import DoctorDetails from "../pages/DoctorDetails";

import PatientAppointments from "../pages/patient/PatientAppointments";
import DoctorAppointments from "../pages/doctor/DoctorAppointments";
import HospitalProfile from "../pages/hospital/HospitalProfile";

import Hospitals from "../pages/Hospitals";
import HospitalDetails from "../pages/HospitalDetails";
import PatientProfile from "../pages/patient/PatientProfile";

import EmergencyProfile from "../pages/EmergencyProfile";
import PatientReports from "../pages/patient/PatientReports";
import DoctorReports from "../pages/doctor/DoctorReports";
import HospitalReports from "../pages/hospital/HospitalReports";
import SuperAdminReports from "../pages/superAdmin/SuperAdminReports";
import EmergencySOS from "../pages/emergency/EmergencySOS";
import SosRequests from "../pages/sos/SosRequests";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Landing />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/doctors/:id" element={<DoctorDetails />} />
        <Route path="/hospitals" element={<Hospitals />} />
        <Route path="/hospitals/:id" element={<HospitalDetails />} />
        <Route path="/emergency/:patientId" element={<EmergencyProfile />} />
        <Route path="/emergency-sos" element={<EmergencySOS mode="public" />} />
      </Route>

      {/* Dashboard Routes */}
      <Route
        element={
          <RoleBasedRoute
            allowedRoles={["patient", "doctor", "hospitalAdmin", "superAdmin"]}
          >
            <DashboardLayout />
          </RoleBasedRoute>
        }
      >
        {/* Main Dashboards */}
        <Route
          path="/patient-dashboard"
          element={
            <RoleBasedRoute allowedRoles={["patient"]}>
              <PatientDashboard />
            </RoleBasedRoute>
          }
        />

        <Route
          path="/doctor-dashboard"
          element={
            <RoleBasedRoute allowedRoles={["doctor"]}>
              <DoctorDashboard />
            </RoleBasedRoute>
          }
        />

        <Route
          path="/hospital-dashboard"
          element={
            <RoleBasedRoute allowedRoles={["hospitalAdmin"]}>
              <HospitalDashboard />
            </RoleBasedRoute>
          }
        />

        <Route
          path="/super-admin-dashboard"
          element={
            <RoleBasedRoute allowedRoles={["superAdmin"]}>
              <SuperAdminDashboard />
            </RoleBasedRoute>
          }
        />

        <Route
          path="/super-admin-dashboard/approved-users"
          element={
            <RoleBasedRoute allowedRoles={["superAdmin"]}>
              <ApprovedUsers />
            </RoleBasedRoute>
          }
        />

        <Route
          path="/super-admin-dashboard/reports"
          element={
            <RoleBasedRoute allowedRoles={["superAdmin"]}>
              <SuperAdminReports />
            </RoleBasedRoute>
          }
        />

        <Route
          path="/super-admin-dashboard/sos-requests"
          element={
            <RoleBasedRoute allowedRoles={["superAdmin"]}>
              <SosRequests />
            </RoleBasedRoute>
          }
        />

        {/* Patient Pages */}
        <Route
          path="/patient-dashboard/appointments"
          element={
            <RoleBasedRoute allowedRoles={["patient"]}>
              <PatientAppointments />
            </RoleBasedRoute>
          }
        />

        <Route
          path="/patient-dashboard/reports"
          element={
            <RoleBasedRoute allowedRoles={["patient"]}>
              <PatientReports />
            </RoleBasedRoute>
          }
        />

        <Route
          path="/patient-dashboard/profile"
          element={
            <RoleBasedRoute allowedRoles={["patient"]}>
              <PatientProfile />
            </RoleBasedRoute>
          }
        />

        <Route
          path="/patient-dashboard/emergency-sos"
          element={
            <RoleBasedRoute allowedRoles={["patient"]}>
              <EmergencySOS mode="patient" />
            </RoleBasedRoute>
          }
        />

        {/* Doctor Pages */}
        <Route
          path="/doctor-dashboard/appointments"
          element={
            <RoleBasedRoute allowedRoles={["doctor"]}>
              <DoctorAppointments />
            </RoleBasedRoute>
          }
        />

        <Route
          path="/doctor-dashboard/reports"
          element={
            <RoleBasedRoute allowedRoles={["doctor"]}>
              <DoctorReports />
            </RoleBasedRoute>
          }
        />

        <Route
          path="/doctor-dashboard/profile"
          element={
            <RoleBasedRoute allowedRoles={["doctor"]}>
              <DoctorProfile />
            </RoleBasedRoute>
          }
        />

        {/* Hospital Admin Pages */}
        <Route
          path="/hospital-dashboard/appointments"
          element={
            <RoleBasedRoute allowedRoles={["hospitalAdmin"]}>
              <DashboardPlaceholder
                title="Hospital Appointments"
                description="Here hospital admins will manage appointment requests and hospital scheduling."
              />
            </RoleBasedRoute>
          }
        />

        <Route
          path="/hospital-dashboard/reports"
          element={
            <RoleBasedRoute allowedRoles={["hospitalAdmin"]}>
              <HospitalReports />
            </RoleBasedRoute>
          }
        />

        <Route
          path="/hospital-dashboard/profile"
          element={
            <RoleBasedRoute allowedRoles={["hospitalAdmin"]}>
              <HospitalProfile />
            </RoleBasedRoute>
          }
        />

        <Route
          path="/hospital-dashboard/sos-requests"
          element={
            <RoleBasedRoute allowedRoles={["hospitalAdmin"]}>
              <SosRequests />
            </RoleBasedRoute>
          }
        />
      </Route>

      {/* Not Found */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
