import { useEffect, useState } from "react";
import axios from "axios";

function EmergencyContacts() {
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState({
    userId: "user999",
    name: "",
    relationship: "",
    phone: "",
  });

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/contacts");
      setContacts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const addContact = async () => {
    if (!form.name || !form.relationship || !form.phone) {
      alert("Please fill all fields");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/contacts", form);

      setForm({
        userId: "user999",
        name: "",
        relationship: "",
        phone: "",
      });

      fetchContacts();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteContact = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/contacts/${id}`);
      fetchContacts();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div
      style={{
        padding: "30px",
        background: "var(--background)",
        color: "var(--text)",
        minHeight: "100vh",
      }}
    >
      <h1
        style={{
          color: "var(--heading)",
          marginBottom: "20px",
        }}
      >
        Emergency Contacts
      </h1>

      <div
        style={{
          background: "var(--cardBackground)",
          padding: "20px",
          borderRadius: "12px",
          marginBottom: "30px",
        }}
      >
        <h2>Add Contact</h2>

        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
          style={inputStyle}
        />

        <input
          placeholder="Relationship"
          value={form.relationship}
          onChange={(e) =>
            setForm({
              ...form,
              relationship: e.target.value,
            })
          }
          style={inputStyle}
        />

        <input
          placeholder="Phone Number"
          value={form.phone}
          onChange={(e) =>
            setForm({
              ...form,
              phone: e.target.value,
            })
          }
          style={inputStyle}
        />

        <button
          onClick={addContact}
          style={buttonStyle}
        >
          Add Contact
        </button>
      </div>

      <h2>Saved Contacts</h2>

      {contacts.length === 0 ? (
        <p>No contacts added.</p>
      ) : (
        contacts.map((contact) => (
          <div
            key={contact._id}
            style={{
              background: "var(--cardBackground)",
              padding: "18px",
              borderRadius: "12px",
              marginBottom: "15px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <h3>{contact.name}</h3>

              <p>{contact.relationship}</p>

              <p>{contact.phone}</p>
            </div>

            <button
              style={{
                background: "#dc3545",
                color: "#fff",
                border: "none",
                padding: "10px 18px",
                borderRadius: "8px",
                cursor: "pointer",
              }}
              onClick={() => deleteContact(contact._id)}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "12px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  fontSize: "16px",
};

const buttonStyle = {
  marginTop: "15px",
  padding: "12px 20px",
  background: "#007bff",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

export default EmergencyContacts;