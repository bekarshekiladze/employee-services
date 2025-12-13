import { useNavigate } from "react-router-dom";
import { Employee } from "../../../types/employee";
import { avatar, icon } from "../../../utils/assetLoader";

interface MobileEmployeeCardProps {
  employee: Employee;
}

export default function MobileEmployeeCard({
  employee,
}: MobileEmployeeCardProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/users/${employee._id}`);
  };
  return (
    <article className="employee" onClick={handleClick}>
      <div className="avatar">
        <div
          className={`employee-img-wrapper ${
            employee.isRemoteWork ? "remote" : ""
          }`}
        >
          <img
            src={avatar(employee.user_avatar)}
            alt={employee.first_name}
            className="img"
          />
        </div>
        <h3 className="username">
          {employee.first_name} {employee.last_name}
        </h3>
      </div>
      <div className="department">
        <img src={icon("briefcase.svg")} alt="briefcase" />
        <span className="department-name">{employee.department}</span>
      </div>
    </article>
  );
}
