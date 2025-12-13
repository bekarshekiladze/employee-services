import { SearchMode, SearchParams } from "../../../types/mainContent";
import AdvancedSearchForm from "./AdvancedSearchForm";
import BasicSearchForm from "./BasicSearchForm";
import SearchTabsComponent from "./SearchTabsComponent";

interface SearchSectionProps {
  searchMode: SearchMode;
  onSearchModeChange: (mode: SearchMode) => void;
  onSearch: (params: SearchParams) => void;
}

export default function SearchSectionComponent({
  searchMode,
  onSearchModeChange,
  onSearch,
}: SearchSectionProps) {
  return (
    <aside className="search-section">
      <SearchTabsComponent
        activeTab={searchMode}
        onTabChange={onSearchModeChange}
      />
      <BasicSearchForm isActive={searchMode === "basic"} onSubmit={onSearch} />
      <AdvancedSearchForm
        isActive={searchMode === "advanced"}
        onSubmit={onSearch}
      />
    </aside>
  );
}
