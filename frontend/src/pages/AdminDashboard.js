import { useEffect, useState } from "react";
import api from "../services/api";

function AdminDashboard() {
  const [requests, setRequests] = useState([]);
  const [message, setMessage] = useState("");

  const loadRequests = async () => {
    const res = await api.get("/request");
    setRequests(res.data);
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const handleAction = async (id, action) => {
    try {
      if (action === "approve") {
        await api.put(`/request/approve/${id}`);
      } else if (action === "reject") {
        await api.put(`/request/reject/${id}`);
      }
      setMessage(`Request ${action}d successfully.`);
      loadRequests();
    } catch (err) {
      setMessage(err.response?.data?.message || "Error performing action.");
    }
  };

  return (
    <div className="container">
        <h2>Admin Dashboard</h2>
        {message && <p className="message">{message}</p>}

        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
        <div>
            <h3>Total Requests: {requests.length}</h3>
            <p>Manage all borrow and return activities below.</p>
        </div>
        <div>
            <button onClick={loadRequests}>🔄 Refresh</button>
        </div>
        </div>

        <table>
        <thead>
            <tr>
            <th>ID</th>
            <th>User</th>
            <th>Equipment</th>
            <th>Status</th>
            <th>Action</th>
            </tr>
        </thead>
        <tbody>
            {requests.map((r) => (
            <tr key={r.id}>
                <td>{r.id}</td>
                <td>{r.user?.name || "Unknown"}</td>
                <td>{r.equipment?.name || "N/A"}</td>
                <td>
                <span
                    style={{
                    backgroundColor:
                        r.status === "Approved"
                        ? "#d4edda"
                        : r.status === "Pending"
                        ? "#fff3cd"
                        : r.status === "Rejected"
                        ? "#f8d7da"
                        : "#e2e3e5",
                    padding: "4px 8px",
                    borderRadius: "6px",
                    fontWeight: "bold",
                    }}
                >
                    {r.status}
                </span>
                </td>
                <td>
                {r.status === "Pending" && (
                    <>
                    <button
                        style={{ backgroundColor: "#28a745", marginRight: 5 }}
                        onClick={() => handleAction(r.id, "approve")}
                    >
                        Approve
                    </button>
                    <button
                        style={{ backgroundColor: "#dc3545" }}
                        onClick={() => handleAction(r.id, "reject")}
                    >
                        Reject
                    </button>
                    </>
                )}
                {r.status === "Approved" && <span>✅ Issued</span>}
                {r.status === "Returned" && <span>📦 Returned</span>}
                </td>
            </tr>
            ))}
        </tbody>
        </table>
    </div>
);

}

export default AdminDashboard;
