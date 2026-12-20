import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import AboutUs from "./aboutUs/aboutUs";
import BrowseMenu from "./browseMenu/main/main";
import Cart from "./cart/cart";
import Main from "./components/main/main";
import ProtectedRoute from "./components/ProtectedRoute";
import ContactUs from "./contactUs/contactUs";
import { useAppContext } from "./context/appContext";
import Faqs from "./faqs/faqs";
import Login from "./loginSignup/login";
import Signup from "./loginSignup/signup";
import MyOrders from "./pages/MyOrders";
import Staff from "./pages/Staff";
import Checkout from "./payment/payment";
import OrderStatus from "./status/status";

// Login and sign-up pages: once logged in, go back to where the user was heading.
function GuestOnly({ children }) {
  const { isAuthenticated, isStaff } = useAppContext();
  const location = useLocation();
  if (!isAuthenticated) return children;
  const target = isStaff ? "/staff" : location.state?.from?.pathname || "/menu";
  return <Navigate to={target} replace />;
}

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/menu" element={<BrowseMenu />} />
        <Route path="/cart" element={<Cart />} />
        <Route
          path="/checkout"
          element={
            <ProtectedRoute role="customer">
              <Checkout />
            </ProtectedRoute>
          }
        />
        <Route
          path="/orders"
          element={
            <ProtectedRoute role="customer">
              <MyOrders />
            </ProtectedRoute>
          }
        />
        <Route
          path="/orders/:id"
          element={
            <ProtectedRoute>
              <OrderStatus />
            </ProtectedRoute>
          }
        />
        <Route
          path="/staff"
          element={
            <ProtectedRoute role="staff">
              <Staff />
            </ProtectedRoute>
          }
        />
        <Route
          path="/login"
          element={
            <GuestOnly>
              <Login />
            </GuestOnly>
          }
        />
        <Route
          path="/signup"
          element={
            <GuestOnly>
              <Signup />
            </GuestOnly>
          }
        />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/faq" element={<Faqs />} />

        {/* Old addresses from the first version */}
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="/order" element={<Navigate to="/cart" replace />} />
        <Route path="/payment" element={<Navigate to="/checkout" replace />} />
        <Route path="/status" element={<Navigate to="/orders" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
