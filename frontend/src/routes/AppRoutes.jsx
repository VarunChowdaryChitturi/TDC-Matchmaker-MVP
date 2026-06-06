import { Routes, Route } from "react-router-dom";
import Matches from "../pages/Matches";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import CustomerDetails from "../pages/CustomerDetails";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/customer/:id" element={<CustomerDetails />} />
      <Route
  path="/matches"
  element={<Matches />}
/>
    </Routes>
  );
}

export default AppRoutes;