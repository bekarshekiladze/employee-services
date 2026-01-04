"use client"

import { useState } from "react";
import { SearchMode, SearchParams, ViewMode } from "../../types/mainContent";
import SearchSectionComponent from "./SearchSection/SearchSectionComponent";
import EmployeesSectionComponent from "./EmployeesSection/EmployeesSectionComponent";
import MobileSearchToggle from "./Mobile/MobileSearchToggle";
import MobileEmployeesList from "./Mobile/MobileEmployeesList";
import useEmployees from "../../hooks/useEmployees";
import useFilteredEmployees from "../../hooks/useFilteredEmployees";

export default function MainContentComponent() {
  const { employees } = useEmployees();

  const [searchParams, setSearchParams] = useState<SearchParams>({});

  const [searchMode, setSearchMode] = useState<SearchMode>("basic");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  // const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);

  const filteredEmployees = useFilteredEmployees(
    employees,
    searchMode,
    searchParams
  );
  const handleSearch = (params: SearchParams) => {
    setSearchParams(params);
  };

  const searchModeChangeHandler = (mode: SearchMode) => {
    setSearchMode(mode);
  };
  const viewModeChangeHandler = (mode: ViewMode) => {
    setViewMode(mode);
  };

  return (
    <main className="main">
      {/* Desktop Content */}
      <div className="desktop-content">
        <div className="center main-center-desktop">
          <SearchSectionComponent
            searchMode={searchMode}
            onSearchModeChange={searchModeChangeHandler}
            onSearch={handleSearch}
          />
          <EmployeesSectionComponent
            employees={filteredEmployees}
            onViewModeChange={viewModeChangeHandler}
            viewMode={viewMode}
          />
        </div>
      </div>
      {/* Mobile Content */}
      <div className="mobile-content">
        <MobileSearchToggle onClick={() => {}} />
        <MobileEmployeesList employees={filteredEmployees} />
      </div>
    </main>
  );
}
