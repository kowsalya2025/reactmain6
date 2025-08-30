// src/components/EmployeeList.jsx
import React, { useState } from "react";
import EmployeeCard from "./EmployeeCard.jsx";

function EmployeeList() {
  const [employees, setEmployees] = useState([
    { id: 1, name: "Alice",   designation: "Developer", department: "IT",    isActive: true },
    { id: 2, name: "Bob",     designation: "Designer",  department: "UI/UX", isActive: false },
    { id: 3, name: "Charlie", designation: "Manager",   department: "HR",    isActive: true },
  ]);

  // callback prop handler: upgrade the designation
  const handlePromote = (id) => {
    setEmployees((prev) =>
      prev.map((emp) => {
        if (emp.id !== id) return emp;
        const alreadySenior = emp.designation.toLowerCase().startsWith("senior ");
        return {
          ...emp,
          designation: alreadySenior ? emp.designation : `Senior ${emp.designation}`,
        };
      })
    );
  };

  return (
    <div className="emp-list">
      <h1 className="title">🏢 Employee Directory</h1>

      <div className="grid">
        {employees.map((emp) => (
          <EmployeeCard
            key={emp.id}
            name={emp.name}
            designation={emp.designation}
            department={emp.department}
            isActive={emp.isActive}
            onPromote={() => handlePromote(emp.id)}  // ← callback prop
          />
        ))}
      </div>
    </div>
  );
}

export default EmployeeList;
