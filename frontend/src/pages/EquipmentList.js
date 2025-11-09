import { useEffect, useState } from "react";
import api from "../services/api";

function EquipmentList({ user }) {
  const [equipment, setEquipment] = useState([]);
  const [newItem, setNewItem] = useState({
    name: "",
    category: "",
    condition: "",
    quantity: 1,
  });
  const [message, setMessage] = useState("");

  // Load all equipment from backend
  const loadEquipment = async () => {
    try {
      const res = await api.get("/equipment");
      setEquipment(res.data);
    } catch (err) {
      console.error("Failed to load equipment:", err);
    }
  };

  useEffect(() => {
    loadEquipment();
  }, []);

  // ✅ Add new equipment (Admin only)
  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await api.post("/equipment", newItem);
      setMessage("Equipment added successfully!");
      setNewItem({ name: "", category: "", condition: "", quantity: 1 });
      loadEquipment();
    } catch (err) {
      setMessage(err.response?.data?.message || "Failed to add equipment.");
    }
  };

  // ✅ Delete equipment (Admin only)
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this item?")) return;
    try {
      await api.delete(`/equipment/${id}`);
      setMessage("Equipment deleted successfully.");
      loadEquipment();
    } catch (err) {
      setMessage(err.response?.data?.message || "Failed to delete equipment.");
    }
  };

  return (
    <div className="container" style={{ padding: 20 }}>
      <h2>Equipment List</h2>
      {message && <p style={{ color: "green" }}>{message}</p>}

      {/* ✅ Admin-only Add Form */}
      {user?.role?.toLowerCase() === "admin" && (
        <div className="admin-section">
          <h3>Add New Equipment</h3>
          <form onSubmit={handleAdd} className="add-form">
            <input
              type="text"
              placeholder="Name"
              value={newItem.name}
              onChange={(e) =>
                setNewItem({ ...newItem, name: e.target.value })
              }
              required
            />
            <input
              type="text"
              placeholder="Category"
              value={newItem.category}
              onChange={(e) =>
                setNewItem({ ...newItem, category: e.target.value })
              }
              required
            />
            <input
              type="text"
              placeholder="Condition"
              value={newItem.condition}
              onChange={(e) =>
                setNewItem({ ...newItem, condition: e.target.value })
              }
              required
            />
            <input
              type="number"
              min="1"
              placeholder="Quantity"
              value={newItem.quantity}
              onChange={(e) =>
                setNewItem({ ...newItem, quantity: e.target.value })
              }
              required
            />
            <button type="submit">Add Equipment</button>
          </form>
        </div>
      )}

      {/* ✅ Equipment Table */}
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Category</th>
            <th>Condition</th>
            <th>Quantity</th>
            {user?.role?.toLowerCase() === "admin" && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {equipment.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.category}</td>
              <td>{item.condition}</td>
              <td>{item.quantity}</td>
              {user?.role?.toLowerCase() === "admin" && (
                <td>
                  <button
                    onClick={() => handleDelete(item.id)}
                    style={{
                      backgroundColor: "#dc3545",
                      color: "white",
                      border: "none",
                      padding: "6px 10px",
                      borderRadius: "4px",
                      cursor: "pointer",
                    }}
                  >
                    Delete
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EquipmentList;
