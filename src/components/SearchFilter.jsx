import React from "react";

export default function SearchFilter({ search, setSearch, filter, setFilter, sort, setSort }) {
  return (
    <div className="row mb-4">
      <div className="col-md-4 mb-2">
        <input
          type="text"
          placeholder="Search Company..."
          className="form-control"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="col-md-4 mb-2">
        <select
          className="form-select"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="">All Industries</option>
          <option value="Software">Software</option>
          <option value="Agriculture">Agriculture</option>
          <option value="Energy">Energy</option>
          <option value="Logistics">Logistics</option>
          <option value="Finance">Finance</option>
          <option value="Healthcare">Healthcare</option>
        </select>
      </div>

      <div className="col-md-4">
        <select
          className="form-select"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="">Sort by</option>
          <option value="asc">Name: A → Z</option>
          <option value="desc">Name: Z → A</option>
        </select>
      </div>
    </div>
  );
}
