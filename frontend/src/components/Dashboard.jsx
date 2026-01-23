import { useEffect, useState } from "react";
import { getAllAccounts } from "../services/accountService";
import AccountTable from "./AccountTable";
import { formatINR } from "../utils/currency";
import { Link } from "react-router-dom";

function Dashboard() {
  const [accounts, setAccounts] = useState([]);

  useEffect(() => {
    load();
  }, []);


  const load = async () => {
    try {
      const data = await getAllAccounts();
      setAccounts(data);
    } catch (err) {
      console.error("Auth error:", err);


      localStorage.removeItem("auth");
      localStorage.removeItem("username");

      navigate("/login");
    }
  };

  const totalBalance = accounts.reduce(
    (sum, acc) => sum + acc.balance,
    0
  );

  return (
    <>
      {/* Cards */}
      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <div className="card p-4 shadow-sm">
            <h6>Total Accounts</h6>
            <h2>{accounts.length}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-4 shadow-sm">
            <h6>Total Balance</h6>
            <h2 className="text-success">{formatINR(totalBalance)}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-4 shadow-sm bg-primary text-white">
            <h6>Quick Action</h6>
            <Link to="/create" className="btn btn-light mt-3">
              + Add Account
            </Link>
          </div>
        </div>
      </div>

      <AccountTable accounts={accounts} reload={load} />
    </>
  );
}

export default Dashboard;
