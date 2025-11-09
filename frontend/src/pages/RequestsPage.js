import { useEffect, useState } from "react";
import api from "../services/api";

function RequestsPage({ user }) {
  const [equipment, setEquipment] = useState([]);
  const [requests, setRequests] = useState([]);
  const [message, setMessage] = useState("");

  // Load equipment & user's requests
  useEffect(() => {
    api.get("/equipment").then((res) => setEquipment(res.data));
    if (user) {
      api.get("/request").then((res) => {
        const mine = res.data.filter((r) => r.userId === user.id);
        setRequests(mine);
      });
    }
  }, [user]);

  const borrowItem = async (equipmentId) => {
    try {
      const res = await api.post("/request/borrow", {
        userId: user.id,
        equipmentId,
      });
      setMessage(res.data.message);
      setRequests([...requests, res.data.req]);
    } catch (err) {
      setMessage(err.response?.data?.message || "Error borrowing item.");
    }
  };

  const returnItem = async (id) => {
    try {
      const res = await api.put(`/request/return/${id}`);
      setMessage(res.data.message);
      // Refresh requests list
      const refreshed = await api.get("/request");
      const mine = refreshed.data.filter((r) => r.userId === user.id);
      setRequests(mine);
    } catch (err) {
      setMessage(err.response?.data?.message || "Return failed.");
    }
  };

  return (
    <div className="container" style={{ padding: 20 }}>
      <h2>My Requests</h2>
      {message && <p>{message}</p>}

      <h3>Borrow New Equipment</h3>
      <ul>
        {equipment.map((e) => (
          <li key={e.id}>
            {e.name} ({e.available}/{e.quantity}){" "}
            {e.available > 0 && (
              <button onClick={() => borrowItem(e.id)}>Borrow</button>
            )}
          </li>
        ))}
      </ul>

      <h3>My Borrowed Items</h3>
      <ul>
        {requests.map((r) => (
          <li key={r.id}>
            {r.equipment?.name} — {r.status}{" "}
            {r.status === "Approved" && (
              <button onClick={() => returnItem(r.id)}>Return</button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default RequestsPage;
