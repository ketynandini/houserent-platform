import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./utils/ProtectedRoute";

import Home from "./modules/common/Home";
import Login from "./modules/common/Login";
import Register from "./modules/common/Register";
import ForgotPassword from "./modules/common/ForgotPassword";

import AdminHome from "./modules/admin/AdminHome";
import AllUsers from "./modules/admin/AllUsers";
import AllProperty from "./modules/admin/AllProperty";
import AdminAllBookings from "./modules/admin/AllBookings";

import OwnerHome from "./modules/user/owner/OwnerHome";
import AddProperty from "./modules/user/owner/AddProperty";
import OwnerProperties from "./modules/user/owner/AllProperties";
import OwnerBookings from "./modules/user/owner/AllBookings";
import OwnerChat from "./modules/user/owner/Chat";
import EditProperty from "./modules/user/owner/EditProperty";

import RenterHome from "./modules/user/renter/RenterHome";
import RenterProperties from "./modules/user/renter/AllProperties";
import RenterBookings from "./modules/user/renter/AllBookings";
import RenterChat from "./modules/user/renter/Chat";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Admin */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminHome />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <ProtectedRoute allowedRole="admin">
              <AllUsers />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/properties"
          element={
            <ProtectedRoute allowedRole="admin">
              <AllProperty />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/bookings"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminAllBookings />
            </ProtectedRoute>
          }
        />

        {/* Owner */}
        <Route
          path="/owner"
          element={
            <ProtectedRoute allowedRole="owner">
              <OwnerHome />
            </ProtectedRoute>
          }
        />
        <Route
          path="/owner/add-property"
          element={
            <ProtectedRoute allowedRole="owner">
              <AddProperty />
            </ProtectedRoute>
          }
        />
        <Route
          path="/owner/properties"
          element={
            <ProtectedRoute allowedRole="owner">
              <OwnerProperties />
            </ProtectedRoute>
          }
        />
        <Route
          path="/owner/bookings"
          element={
            <ProtectedRoute allowedRole="owner">
              <OwnerBookings />
            </ProtectedRoute>
          }
        />
        <Route
          path="/owner/chat"
          element={
            <ProtectedRoute allowedRole="owner">
              <OwnerChat />
            </ProtectedRoute>
          }
        />

        <Route
          path="/owner/edit-property/:id"
          element={
            <ProtectedRoute allowedRole="owner">
              <EditProperty />
            </ProtectedRoute>
          }
        />

        {/* Renter */}
        <Route
          path="/renter"
          element={
            <ProtectedRoute allowedRole="renter">
              <RenterHome />
            </ProtectedRoute>
          }
        />
        <Route
          path="/renter/properties"
          element={
            <ProtectedRoute allowedRole="renter">
              <RenterProperties />
            </ProtectedRoute>
          }
        />
        <Route
          path="/renter/bookings"
          element={
            <ProtectedRoute allowedRole="renter">
              <RenterBookings />
            </ProtectedRoute>
          }
        />
        <Route
          path="/renter/chat"
          element={
            <ProtectedRoute allowedRole="renter">
              <RenterChat />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
