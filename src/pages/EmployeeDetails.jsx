
import { Link, useNavigate, useParams } from "react-router-dom";
import { departments } from "../data/employees";

function EmployeeDetails({ employees, onDelete }) {
    const { id } = useParams();
    const navigate = useNavigate();

    const employee = employees.find(
        (item) => item.id === Number(id)
    );

    if (!employee) {
        return (
            <div className="content-card">
                <h2>Employee Not Found</h2>
                <Link to="/employees">Back to Employees</Link>
            </div>
        );
    }

    const department = departments.find(
        (item) => item.id === employee.departmentId
    );

    function handleDelete() {
        const confirmed = window.confirm(
            "Are you sure you want to delete this employee?"
        );

        if (confirmed) {
            onDelete(employee.id);
            navigate("/employees", {
                state: { message: "Employee deleted successfully." }
            });
        }
    }

    return (
        <div>
            <div className="page-heading">
                <div>
                    <h1>Employee Details</h1>
                    <p>View complete employee information.</p>
                </div>

                <Link to="/employees">Back to Employees</Link>
            </div>

            <div className="content-card details-card">
                <h2>{employee.name}</h2>

                <div className="detail-row">
                    <strong>Employee ID:</strong>
                    <span>{employee.id}</span>
                </div>

                <div className="detail-row">
                    <strong>Email:</strong>
                    <span>{employee.email}</span>
                </div>

                <div className="detail-row">
                    <strong>Position:</strong>
                    <span>{employee.position}</span>
                </div>

                <div className="detail-row">
                    <strong>Department:</strong>
                    <span>{department?.name}</span>
                </div>

                <div className="detail-row">
                    <strong>Salary:</strong>
                    <span>PKR {employee.salary.toLocaleString()}</span>
                </div>

                <div className="form-actions">
                    <Link
                        className="primary-btn"
                        to={`/employees/${employee.id}/edit`}
                    >
                        Edit Employee
                    </Link>

                    <button className="delete-btn" onClick={handleDelete}>
                        Delete Employee
                    </button>
                </div>
            </div>
        </div>
    );
}

export default EmployeeDetails;
