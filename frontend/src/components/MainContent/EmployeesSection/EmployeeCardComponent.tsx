import { useNavigate } from "react-router-dom";
import { Employee } from "../../../types/employee";
import { avatar, icon } from "../../../utils/assetLoader";

interface EmployeeCardProps {
  employee: Employee;
}
export default function EmployeeCardComponent({ employee }: EmployeeCardProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/users/${employee._id}`);
  };

  return (
    <article className="employee" data-id={employee._id} onClick={handleClick}>
      {/* avatar */}
      <div className="avatar">
        <div
          className={`avatar-img-wrapper ${
            employee.isRemoteWork ? "remote" : ""
          }`}
        >
          <img src={avatar(employee.user_avatar)} alt="" className="img" />
        </div>
        <h3 className="name">
          {employee.first_name} {employee.last_name}
        </h3>
      </div>
      {/* info */}
      <div className="employee-info">
        <div className="field">
          <img src={icon("briefcase.svg")} alt="Briefcase " />
          <span className="department">{employee.department}</span>
        </div>
        <div className="door">
          <img src={icon("door.svg")} alt="Door" />
          <span className="room">{employee.room}</span>
        </div>
      </div>
    </article>
  );
}
