import { BrowserRouter, Routes, Route } from "react-router-dom";
import Reports from "../pages/Reports";
import MainLayout from "../layouts/MainLayout";

import Dashboard from "../pages/Dashboard";
import Rooms from "../pages/Rooms";
import Reservations from "../pages/Reservations";
import Customers from "../pages/Customers";
import Payments from "../pages/Payments";
import Invoices from "../pages/Invoices";
import Settings from "../pages/Settings";
import CheckInOut from "../pages/CheckInOut";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        <Route element={<MainLayout />}>

          <Route path="/reports" element={<Reports />} />

          <Route path="/" element={<Dashboard />} />

          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/rooms" element={<Rooms />} />

          <Route path="/reservations" element={<Reservations />} />

          <Route path="/customers" element={<Customers />} />

          <Route path="/payments" element={<Payments />} />

          <Route path="/invoices" element={<Invoices />} />

          <Route path="/settings" element={<Settings />} />

          <Route path="/check-in-out" element={<CheckInOut />} />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;