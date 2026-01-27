import { Routes, Route,  Navigate } from "react-router-dom";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import Navbar from "./components/Navbar";
import AccountForm from "./components/AccountForm";

function App() {
  const isAuthenticated = !!localStorage.getItem("auth");

  return (
    <>
      {isAuthenticated && <Navbar />}

      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={
            isAuthenticated
              ? <Dashboard />
              : <Navigate to="/login" replace />
          }
        />

          <Route
                    path="/create"
                    element={
                      isAuthenticated
                        ? <AccountForm />
                        : <Navigate to="/login" replace />
                    }
                  />
      </Routes>
    </>
  );
}

export default App;
