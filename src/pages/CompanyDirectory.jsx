import { useEffect, useState } from "react";
import companiesData from "../data/companies.json";
import CompanyCard from "../components/CompanyCard";
import SearchFilter from "../components/SearchFilter";

export default function CompanyDirectory() {
  const [companies, setCompanies] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const [sort, setSort] = useState("");
  const [loading, setLoading] = useState(true);

  const itemsPerPage = 6;
  const [page, setPage] = useState(1);

  useEffect(() => {
    setTimeout(() => {
      setCompanies(companiesData);
      setLoading(false);
    }, 500);
  }, []);

  // Filter + sort data
  const getFilteredCompanies = () => {
    let data = companies.filter(
      (c) =>
        c.name.toLowerCase().includes(search.toLowerCase()) &&
        (filter ? c.industry === filter : true)
    );
    if (sort === "asc") data.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "desc") data.sort((a, b) => b.name.localeCompare(a.name));
    return data;
  };

  const filteredCompanies = getFilteredCompanies();

  // Calculate total pages based on current filtered data
  const totalPages = Math.max(Math.ceil(filteredCompanies.length / itemsPerPage), 1);

  // Clamp page to valid range
  const currentPage = Math.min(Math.max(page, 1), totalPages);

  // Slice for current page
  const paginatedData = filteredCompanies.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Reset page to 1 whenever filter/search/sort changes
  useEffect(() => {
    setPage(1);
  }, [search, filter, sort]);

  const handlePrev = () => setPage((prev) => Math.max(prev - 1, 1));
  const handleNext = () => setPage((prev) => Math.min(prev + 1, totalPages));

  return (
    <div className="container py-4">
      <h2 className="text-center mb-4 text-white simple-font"><i>Company Directory</i></h2>

      <SearchFilter
        search={search}
        setSearch={setSearch}
        filter={filter}
        setFilter={setFilter}
        sort={sort}
        setSort={setSort}
      />

      {loading ? (
        <p className="text-center">Loading data...</p>
      ) : paginatedData.length > 0 ? (
        <>
          <div className="row">
            {paginatedData.map((company) => (
              <CompanyCard key={company.id} company={company} />
            ))}
          </div>

          <div className="d-flex justify-content-center mt-3 gap-2">
            <button
              className="btn btn-outline-primary"
              onClick={handlePrev}
              disabled={currentPage === 1}
            >
              Prev
            </button>

            <span className="btn btn-outline-secondary disabled">
              Page {currentPage} of {totalPages}
            </span>

            <button
              className="btn btn-outline-primary"
              onClick={handleNext}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </div>
        </>
      ) : (
        <p className="text-center text-danger">No Results Found</p>
      )}
    </div>
  );
}
