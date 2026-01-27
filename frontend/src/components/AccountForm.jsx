import { useState } from "react";
import { createAccount } from "../services/accountService";
import { useNavigate } from "react-router-dom";

function AccountForm() {
  const navigate = useNavigate();

//   const [accountNumber, setAccountNumber] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [balance, setBalance] = useState("");
  const [maxLimit, setMaxLimit] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const bal = Number(balance);
    const limit = Number(maxLimit);

    if (bal < 0) {
      setError("Balance cannot be negative");
      return;
    }

    if (bal > limit) {
      setError(`Initial balance cannot exceed ₹${limit}`);
      return;
    }

      if (limit < 0 || bal > limit) {
           setError(`Initial balance cannot exceed ₹${limit}`);
           return;
         }

    try {
      setError("");

      await createAccount({
//         accountNumber,
        customerName,
        balance: bal,
        maxLimit: limit
      });

      navigate("/");
    } catch (err) {
      setError("Failed to create account");
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <div className="card shadow-sm p-4">
          <h4>Create New Account</h4>


          {error && (
            <div className="alert alert-danger mb-3">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
{/*             <input */}
{/*                 className="form-control mb-3" */}
{/*                             placeholder="Account Number" */}
{/*                             value={accountNumber} */}
{/*                             onChange={(e) => setAccountNumber(e.target.value)} */}
{/*                             required */}
{/*             /> */}

            <input
              className="form-control mb-3"
              placeholder="Customer Name"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              required
            />

            <input
              type="number"
              className="form-control mb-3"
              placeholder="Initial Balance"
              value={balance}
              onChange={(e) => setBalance(e.target.value)}
              required
            />

            <input
              type="number"
              className="form-control mb-3"
              placeholder="Maximum Allowed Balance"
              value={maxLimit}
              onChange={(e) => setMaxLimit(e.target.value)}
              required
            />

            <div className="text-end">
              <button
                className="btn btn-secondary me-2"
                type="button"
                onClick={() => navigate("/")}
              >
                Cancel
              </button>

              <button className="btn btn-primary" type="submit">
                Create Account
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AccountForm;
