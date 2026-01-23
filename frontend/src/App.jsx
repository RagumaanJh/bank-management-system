import { Routes, Route } from "react-router-dom";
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
        <Route path="/" element={isAuthenticated ? <Dashboard /> : <Login />} />

          <Route
            path="/create"
            element={isAuthenticated ? <AccountForm /> : <Login />}
          />
      </Routes>
    </>
  );
}

export default App;
