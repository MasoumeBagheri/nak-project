import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import SignIn from "./features/auth/signin/signin-form";
import SignUp from "./features/auth/signup/signup-form";
import Attribute from "./features/attribute/Attribute";
import Dashboard from "./features/dashboard/dashboard";
import ProtectedLayout from "./components/protected-layout/protected-layout";
import Products from "./features/products/Products";

import { ToastContainer } from "react-toastify";

import { useNetworkStatus } from "./hooks/useNetworkStatus";

import "react-toastify/dist/ReactToastify.css";

function App() {
  useNetworkStatus();
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />

        <Route path="/" element={<ProtectedLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/attribute" element={<Attribute />} />
          <Route path="/products" element={<Products />} />
        </Route>

        <Route path="*" element={<Navigate to="/signin" replace />} />
      </Routes>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        draggable
        theme="light"
      />
    </BrowserRouter>
  );
}

export default App;
