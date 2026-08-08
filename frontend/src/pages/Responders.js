import { useEffect, useState } from "react";
import axios from "axios";

function Responders() {
  const [responders, setResponders] = useState([]);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    type: "Police",
    latitude: "",
    longitude: "",
    status: "Available",
  });

  useEffect(() => {
    fetchResponders();
  }, []);

  const fetchResponders = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/responders");
      setResponders(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const addResponder = async () => {
    try {
      await axios.post("http://localhost:5000/api/responders", form);

      setForm({
        name: "",
        phone: "",
        type: "Police",
        latitude: "",
        longitude: "",
        status: "Available",
      });

      fetchResponders();
    } catch (err) {
      console.error(err);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await axios.put(
        `http://localhost:5000/api/responders/${id}/status`,
        { status }
      );

      fetchResponders();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteResponder = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/responders/${id}`);

      fetchResponders();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div
      style={{
        padding: 30,
        background: "var(--background)",
        color: "var(--text)",
        minHeight: "100vh",
      }}
    >
      <h1>Responder Management</h1>

      <div
        style={{
          background: "var(--cardBackground)",
          padding: 20,
          borderRadius: 10,
          marginBottom: 30,
        }}
      >
        <h2>Add Responder</h2>

        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
          style={input}
        />

        <input
          placeholder="Phone"
          value={form.phone}
          onChange={(e) =>
            setForm({ ...form, phone: e.target.value })
          }
          style={input}
        />

        <select
          value={form.type}
          onChange={(e) =>
            setForm({ ...form, type: e.target.value })
          }
          style={input}
        >
          <option>Police</option>
          <option>Ambulance</option>
          <option>Volunteer</option>
        </select>

        <input
          placeholder="Latitude"
          value={form.latitude}
          onChange={(e) =>
            setForm({ ...form, latitude: e.target.value })
          }
          style={input}
        />

        <input
          placeholder="Longitude"
          value={form.longitude}
          onChange={(e) =>
            setForm({ ...form, longitude: e.target.value })
          }
          style={input}
        />

        <button onClick={addResponder} style={button}>
          Add Responder
        </button>
      </div>

      <h2>Responders</h2>

      {responders.map((r) => (
        <div
          key={r._id}
          style={{
            background: "var(--cardBackground)",
            padding: 20,
            borderRadius: 10,
            marginBottom: 15,
          }}
        >
          <h3>{r.name}</h3>

          <p>📞 {r.phone}</p>

          <p>🚑 {r.type}</p>

          <p>
            📍 {r.latitude}, {r.longitude}
          </p>

          <select
            value={r.status}
            onChange={(e) =>
              updateStatus(r._id, e.target.value)
            }
            style={input}
          >
            <option>Available</option>
            <option>Busy</option>
            <option>Offline</option>
          </select>

          <button
            style={{
              ...button,
              background: "#dc3545",
            }}
            onClick={() => deleteResponder(r._id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

const input = {
  width: "100%",
  padding: 12,
  marginTop: 10,
  marginBottom: 10,
  borderRadius: 8,
};

const button = {
  padding: 12,
  background: "#007bff",
  color: "#fff",
  border: "none",
  borderRadius: 8,
  cursor: "pointer",
};

export default Responders;