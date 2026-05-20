import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import PublicLayout from "../components/layout/PublicLayout";
import AdminLayout from "../components/layout/AdminLayout";

import ProtectedRoute from "./ProtectedRoute";

import Home from "../pages/public/Home";
import Services from "../pages/public/Services";
import About from "../pages/public/About";
import Contact from "../pages/public/Contact";
import ProjectRequest from "../pages/public/ProjectRequest";
import TrackRequest from "../pages/public/TrackRequest";

import Login from "../pages/auth/Login";

import AdminDashboard from "../pages/admin/AdminDashboard";
import ManageRequests from "../pages/admin/ManageRequests";
import RequestDetails from "../pages/admin/RequestDetails";
import ManageEmployees from "../pages/admin/ManageEmployees";
import ManageProjects from "../pages/admin/ManageProjects";
import ManagePayments from "../pages/admin/ManagePayments";
import ManageClients from "../pages/admin/ManageClients";
import Notifications from "../pages/admin/Notifications";
import AuditLogs from "../pages/admin/AuditLogs";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="/project-request"
          element={<ProjectRequest />}
        />
        <Route
          path="/track-request"
          element={<TrackRequest />}
        />
      </Route>

      {/* Auth Routes */}
      <Route path="/login" element={<Login />} />

      {/* Admin Protected Routes */}
      <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route
            index
            element={<Navigate to="/admin/dashboard" replace />}
          />
          <Route
            path="dashboard"
            element={<AdminDashboard />}
          />
          <Route
            path="requests"
            element={<ManageRequests />}
          />
          <Route
            path="requests/:id"
            element={<RequestDetails />}
          />
          <Route
            path="employees"
            element={<ManageEmployees />}
          />
          <Route
            path="projects"
            element={<ManageProjects />}
          />
          <Route
            path="payments"
            element={<ManagePayments />}
          />
          <Route
            path="clients"
            element={<ManageClients />}
          />
          <Route
            path="notifications"
            element={<Notifications />}
          />
          <Route
            path="audit-logs"
            element={<AuditLogs />}
          />
        </Route>
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;