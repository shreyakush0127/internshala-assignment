import React, { useState } from "react";
import { InputField } from "./components/InputField";
import { DataTable } from "./components/DataTable";

const sampleData = [
  { id: 1, name: "Shreya", age: 22, email: "shreya@example.com" },
  { id: 2, name: "Aman", age: 24, email: "aman@example.com" },
  { id: 3, name: "Rahul", age: 21, email: "rahul@example.com" },
];

const columns = [
  { key: "name", title: "Name", dataIndex: "name", sortable: true },
  { key: "age", title: "Age", dataIndex: "age", sortable: true },
  { key: "email", title: "Email", dataIndex: "email" },
];

export default function App() {
  const [text, setText] = useState("");

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Internshala Assignment Demo</h1>

      <InputField
        label="Username"
        placeholder="Enter your name"
        value={text}
        onChange={(e) => setText(e.target.value)}
        helperText="This is a helper text"
        errorMessage="This field is required"
        invalid={text === ""}
        clearable
      />

      <DataTable
        data={sampleData}
        columns={columns}
        selectable
        onRowSelect={(rows) => console.log("Selected Rows:", rows)}
      />
    </div>
  );
}
