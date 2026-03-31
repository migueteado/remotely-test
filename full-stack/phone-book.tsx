import React, { useState } from "react";
import { createRoot } from "react-dom/client";

const style = {
  table: {
    borderCollapse: "collapse",
  },
  tableCell: {
    border: "1px solid gray",
    margin: 0,
    padding: "5px 10px",
    width: "max-content",
    minWidth: "150px",
  },
  form: {
    container: {
      padding: "20px",
      border: "1px solid #F0F8FF",
      borderRadius: "15px",
      width: "max-content",
      marginBottom: "40px",
    },
    inputs: {
      marginBottom: "5px",
    },
    submitBtn: {
      marginTop: "10px",
      padding: "10px 15px",
      border: "none",
      backgroundColor: "lightseagreen",
      fontSize: "14px",
      borderRadius: "5px",
    },
  },
};

function PhoneBookForm({ addEntry }) {
  const [firstName, setFirstName] = useState("Coder");
  const [lastName, setLastName] = useState("Byte");
  const [phone, setPhone] = useState("8885559999");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newEntry = { firstName, lastName, phone };
    addEntry(newEntry);

    setFirstName("");
    setLastName("");
    setPhone("");
  };

  const isDisabled = !firstName || !lastName || !phone;

  return (
    <form onSubmit={handleSubmit} style={style.form.container}>
      <label>First name:</label>
      <br />
      <input
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
        style={style.form.inputs}
        className="userFirstname"
        name="userFirstname"
        type="text"
      />
      <br />
      <label>Last name:</label>
      <br />
      <input
        value={lastName}
        onChange={(e) => setLastName(e.target.value)}
        style={style.form.inputs}
        className="userLastname"
        name="userLastname"
        type="text"
      />
      <br />
      <label>Phone:</label>
      <br />
      <input
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        style={style.form.inputs}
        className="userPhone"
        name="userPhone"
        type="text"
      />
      <br />
      <input
        disabled={isDisabled}
        style={style.form.submitBtn}
        className="submitButton"
        type="submit"
        value="Add User"
      />
    </form>
  );
}

function InformationTable(props) {
  return (
    <table style={style.table} className="informationTable">
      <thead>
        <tr>
          <th style={style.tableCell}>First name</th>
          <th style={style.tableCell}>Last name</th>
          <th style={style.tableCell}>Phone</th>
        </tr>
      </thead>
      {props.entries?.length > 0 && (
        <tbody>
          {props.entries.map((entry) => (
            <tr>
              <td>{entry.firstName}</td>
              <td>{entry.lastName}</td>
              <td>{entry.phone}</td>
            </tr>
          ))}
        </tbody>
      )}
    </table>
  );
}

function Application(props) {
  const [entries, setEntries] = useState([]);

  const addEntry = (entry) => {
    const updated = [...entries, entry].sort((a, b) =>
      a.lastName.localeCompare(b.lastName),
    );
    setEntries(updated);
  };

  return (
    <section>
      <PhoneBookForm addEntry={addEntry} />
      <InformationTable entries={entries} />
    </section>
  );
}

const container = document.getElementById("root");
const root = createRoot(container);
root.render(<Application />);
