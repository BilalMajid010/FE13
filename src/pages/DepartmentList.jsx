
import { Link } from "react-router-dom";
import { departments } from "../data/employees";

function DepartmentList({ employees }) {
    return (
        <div>
            <div className="page-heading">
                <div>
                    <h1>Departments</h1>
                    <p>View all company departments.</p>
                </div>
            </div>

            <div className="department-grid">
                {departments.map((department) => {
                    const employeeCount = employees.filter(
                        (employee) =>
                            employee.departmentId === department.id
                    ).length;

                    return (
                        <div className="content-card" key={department.id}>
                            <h2>{department.name}</h2>

                            <p>{department.description}</p>

                            <div className="department-info">
                                <span>Manager: {department.manager}</span>
                                <span>Employees: {employeeCount}</span>
                            </div>

                            <Link to={`/departments/${department.id}`}>
                                View Department
                            </Link>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default DepartmentList;
