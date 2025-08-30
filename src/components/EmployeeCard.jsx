// src/components/EmployeeCard.jsx
import React, { Component } from "react";
import "./employee.css"; // optional if you want a separate css file (or use App.css)

class EmployeeCard extends Component {
  render() {
    const { name, designation, department, isActive, onPromote } = this.props;

    return (
      <div className="emp-card">
        <div className="emp-header">
          <h3 className="emp-name">{name}</h3>
          {isActive ? (
            <span className="emp-status active">Active</span>
          ) : (
            <span className="emp-status inactive">Not Available</span>
          )}
        </div>

        <p className="emp-line"><strong>Designation:</strong> {designation}</p>
        <p className="emp-line"><strong>Department:</strong> {department}</p>

        <button
          className="emp-btn"
          onClick={onPromote}
          disabled={!isActive}
          title={!isActive ? "Employee is not available" : "Promote"}
        >
          Promote
        </button>
      </div>
    );
  }
}

export default EmployeeCard;
