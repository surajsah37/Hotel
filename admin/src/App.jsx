import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AddHotel from "./pages/AddHotel";
import ViewHotels from "./pages/ViewHotels";
import PrivateRoute from "./utils/PrivateRoute";
import AddRoom from "./pages/AddRoom";
import ViewRooms from "./pages/ViewRooms";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* PUBLIC ROUTE */}
        <Route path="/" element={<Login />} />

        {/* ADMIN DASHBOARD */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />

        {/* ADD HOTEL */}
        <Route
          path="/add-hotel"
          element={
            <PrivateRoute>
              <AddHotel />
            </PrivateRoute>
          }
        />

        {/* VIEW HOTELS */}
        <Route
          path="/view-hotels"
          element={
            <PrivateRoute>
              <ViewHotels />
            </PrivateRoute>
          }
        />

        <Route
  path="/add-room"
  element={
    <PrivateRoute>
      <AddRoom />
    </PrivateRoute>
  }
   />
   <Route
  path="/view-rooms"
  element={
    <PrivateRoute>
      <ViewRooms />
    </PrivateRoute>
  }
/>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
