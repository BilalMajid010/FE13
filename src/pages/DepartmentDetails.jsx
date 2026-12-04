
import { Link, useParams } from "react-router-dom";
import { departments } from "../data/employees";

function DepartmentDetails({ employees }) {
    const { id } = useParams();

    const department = departments.find(
        (item) => item.id === Number(id)
    );

    if (!department) {
        return (
            <div className="content-card">
                <h2>Department Not Found</h2>
                <Link to="/departments">Back to Departments</Link>
            </div>
        );
    }

    const departmentEmployees = employees.filter(
        (employee) => employee.departmentId === department.id
    );

    return (
        <div>
            <div className="page-heading">
                <div>
                    <h1>{department.name}</h1>
                    <p>Department Information</p>
                </div>

                <Link to="/departments">Back to Departments</Link>
            </div>

            <div className="content-card">
                <div className="detail-row">
                    <strong>Description:</strong>
                    <span>{department.description}</span>
                </div>

                <div className="detail-row">
                    <strong>Manager:</strong>
                    <span>{department.manager}</span>
                </div>

                <div className="detail-row">
                    <strong>Total Employees:</strong>
                    <span>{departmentEmployees.length}</span>
                </div>
            </div>

            <div className="content-card">
                <h2>Department Employees</h2>

                {departmentEmployees.length === 0 ? (
                    <p>No employees in this department.</p>
                ) : (
                    departmentEmployees.map((employee) => (
                        <div className="recent-item" key={employee.id}>
                            <div>
                                <h3>{employee.name}</h3>
                                <p>{employee.position}</p>
                            </div>

                            <Link to={`/employees/${employee.id}`}>
                                View
                            </Link>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default DepartmentDetails;
