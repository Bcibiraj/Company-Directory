import React from "react";

export default function CompanyCard({ company }) {
  const badgeColor = {
    Software: "primary",
    Agriculture: "success",
    Energy: "warning",
    Logistics: "info",
    Finance: "dark",
    Electronics: "secondary",
    Healthcare: "danger",
    Aviation: "primary",
    Construction: "warning",
    Automobile: "dark",
    Education: "info",
    Textile: "secondary",
    Retail: "success",
    Pharmaceutical: "danger"
  };

  return (
    <div className="col-md-4 mb-3" >
      <div className="card shadow-sm p-3 hover-card">
        <h5 className="card-title d-flex align-items-center gap-2">
          <i className="bi bi-building"></i> {company.name}
        </h5>

        <span className={`badge bg-${badgeColor[company.industry]}`}>
          {company.industry}
        </span>

        <p className="card-text mt-2">
          <i className="bi bi-geo-alt-fill"></i> {company.location}
        </p>
      </div>
    </div>
  );
}
