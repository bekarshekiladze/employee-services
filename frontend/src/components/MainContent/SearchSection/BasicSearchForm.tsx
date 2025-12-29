import { FormEvent, useState } from "react";
import { SearchParams } from "../../../types/mainContent";

interface BasicSearchFormProps {
  isActive: boolean;
  onSubmit: (params: SearchParams) => void;
}

export default function BasicSearchForm({
  isActive,
  onSubmit,
}: BasicSearchFormProps) {
  const [searchValue, setSearchValue] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit({ search: searchValue });
  };
  return (
    <form
      className={`simple-search ${isActive ? "active" : ""}`}
      onSubmit={handleSubmit}
    >
      <div className="form-group">
        <input
          type="search"
          className="simple-search-input"
          placeholder="Search here"
          name="search"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
        />
      </div>
      <div className="form-group">
        <button type="submit" className="simple-search-submit">
          search
        </button>
      </div>
    </form>
  );
}
