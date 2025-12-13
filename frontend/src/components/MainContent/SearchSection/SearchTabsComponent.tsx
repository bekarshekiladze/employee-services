import { SearchMode } from "../../../types/mainContent";

interface SearchTabsProps {
  activeTab: SearchMode;
  onTabChange: (tab: SearchMode) => void;
}

export default function SearchTabsComponent({
  activeTab,
  onTabChange,
}: SearchTabsProps) {
  return (
    <div className="tabs-panel search-tabs">
      <button
        className={`search-tab basic-search-tab ${
          activeTab === "basic" ? "active" : ""
        }`}
        onClick={() => onTabChange("basic")}
      >
        <p className="search-tab-name">basic search</p>
      </button>
      <button
        className={`search-tab advanced-search-tab ${
          activeTab === "advanced" ? "active" : ""
        }`}
        onClick={() => onTabChange("advanced")}
      >
        <p className="search-tab-name">advanced search</p>
      </button>
    </div>
  );
}
