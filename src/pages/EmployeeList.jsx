
import { Link } from "react-router-dom";
import { initialEmployees, departments } from "../data/employees";

function EmployeeList({ employees }) {
    function getDepartment(id) {
        return departments.find((department) => department.id === id);
    }

    return (
        <div>
            <div className="page-heading">
                <div>
                    <h1>Employees</h1>
                    <p>View all registered employees.</p>
                </div>

                <Link className="primary-btn" to="/employees/new">
                    Add Employee
                </Link>
            </div>

            <div className="content-card">
                {employees.length === 0 ? (
                    <p>No employees found.</p>
                ) : (
                    <div className="table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Position</th>
                                    <th>Department</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {employees.map((employee) => {
                                    const department = getDepartment(
                                        employee.departmentId
                                    );

                                    return (
                                        <tr key={employee.id}>
                                            <td>{employee.name}</td>
                                            <td>{employee.email}</td>
                                            <td>{employee.position}</td>
                                            <td>{department?.name}</td>
                                            <td>
                                                <Link to={`/employees/${employee.id}`}>
                                                    View
                                                </Link>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}

export default EmployeeList;
