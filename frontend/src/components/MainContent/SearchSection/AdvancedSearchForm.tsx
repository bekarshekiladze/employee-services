import { FormEvent, useState } from "react";
import { SearchParams } from "../../../types/mainContent";

interface AdvancedSearchFormProps {
  isActive: boolean;
  onSubmit: (params: SearchParams) => void;
}

export default function AdvancedSearchForm({
  isActive,
  onSubmit,
}: AdvancedSearchFormProps) {
  const [formData, setFormData] = useState<SearchParams>({
    name: "",
    email: "",
    phone: "",
    skype: "",
    building: "any",
    room: "",
    department: "any",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <form
      className={`advanced-search ${isActive ? "active" : ""}`}
      onSubmit={handleSubmit}
    >
      {/* Name */}
      <div className="input-group">
        <p className="group-name">Name</p>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
        />
      </div>
      {/* Email */}
      <div className="input-group">
        <p className="group-name">Email</p>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />
      </div>
      {/* Phone & Skype */}
      <div className="form-group">
        <div className="input-group">
          <p className="group-name">Phone</p>
          <input
            type="phone"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
          />
        </div>
        <div className="input-group">
          <p className="group-name">Skype</p>
          <input
            type="text"
            name="skype"
            placeholder="Skype"
            value={formData.skype}
            onChange={handleChange}
          />
        </div>
      </div>

      {/* Building & Room */}
      <div className="form-group">
        <div className="input-group">
          <p className="group-name">Building</p>
          <select
            name="building"
            value={formData.building}
            onChange={handleChange}
          >
            <option value="any">Any</option>
          </select>
        </div>
        <div className="input-group">
          <p className="group-name">Room</p>
          <input
            type="text"
            name="room"
            placeholder="Room N"
            value={formData.room}
            onChange={handleChange}
          />
        </div>
      </div>

      {/* Department */}
      <div className="input-group">
        <p className="group-name">Department</p>
        <select
          name="department"
          value={formData.department}
          onChange={handleChange}
        >
          <option value="any">Any</option>
        </select>
      </div>

      <button type="submit" className="advanced-search-submit">
        search
      </button>
    </form>
  );
}
