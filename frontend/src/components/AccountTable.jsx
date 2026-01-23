import { useState } from "react";
import { deleteAccount, updateAccount } from "../services/accountService";
import { formatINR } from "../utils/currency";

function AccountTable({ accounts, reload }) {
  const [editing, setEditing] = useState(null);

  const handleDelete = async (id) => {
    await deleteAccount(id);
    reload();
  };

  const handleSave = async () => {
      const bal = Number(editing.balance);
      const limit = Number(editing.maxLimit);
    if (bal < 0) {
      alert("Balance cannot be negative");
      return;
    }
    if(limit <0 || limit < editing.balance){
      alert("Invalid Max Limit");
      return;
    }

    await updateAccount(editing.id, {
      accountNumber: editing.accountNumber,
      customerName: editing.customerName,
      balance: Number(editing.balance),
      maxLimit: Number(editing.maxLimit)
    });

    setEditing(null);
    reload();
  };

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h5>Account Management</h5>

        <table className="table mt-3">
          <thead>
            <tr>
              <th>Account Number</th>
              <th>Customer Name</th>
              <th>Balance</th>
              <th>Max Limit</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {accounts.map((a) => (
              <tr key={a.id}>
                <td>{a.accountNumber}</td>
                <td>{a.customerName}</td>
                <td className="text-success">
                  {formatINR(a.balance)}
                </td>
                <td className="text-muted">
                  {formatINR(a.maxLimit)}
                </td>

                <td>
                  <button
                    type="button"
                    className="btn btn-sm btn-primary me-2"
                    onClick={() => setEditing({ ...a })}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleDelete(a.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

          {editing && (
            <>

              <div
                className="blur-overlay"
                onClick={() => setEditing(null)}
              ></div>

              {/* Modal */}
              <div className="custom-modal">
                <div className="modal-content p-4">
                  <h5 className="mb-3">Edit Account</h5>

                  <div className="mb-2">
                    <label className="form-label">Account Number</label>
                    <input
                      className="form-control"
                      value={editing.accountNumber}
                      onChange={(e) =>
                        setEditing({
                          ...editing,
                          accountNumber: e.target.value
                        })
                      }
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Maximum Allowed Limit</label>
                   <input
                     type="number"
                     className="form-control"
                     value={editing.maxLimit}
                     onChange={(e) =>
                       setEditing({
                         ...editing,
                         maxLimit: e.target.value
                       })
                     }
                   />

                  </div>


                  <div className="mb-2">
                    <label className="form-label">Customer Name</label>
                    <input
                      className="form-control"
                      value={editing.customerName}
                      onChange={(e) =>
                        setEditing({
                          ...editing,
                          customerName: e.target.value
                        })
                      }
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Balance</label>
                    <input
                      type="number"
                      className="form-control"
                      value={editing.balance}
                      onChange={(e) =>
                        setEditing({
                          ...editing,
                          balance: e.target.value
                        })
                      }
                    />
                  </div>

                  <div className="text-end">
                    <button
                      className="btn btn-secondary me-2"
                      onClick={() => setEditing(null)}
                    >
                      Cancel
                    </button>

                    <button
                      className="btn btn-primary"
                      onClick={handleSave}
                    >
                      Save
                    </button>
                  </div>
                </div>
           </div>
            </>
          )}

</div>
  );
}


export default AccountTable;
