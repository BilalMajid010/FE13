
import { Link } from "react-router-dom";
import { initialEmployees, departments } from "../data/employees";

function Dashboard() {
    return (
        <div>
            <div className="page-heading">
                <h1>Dashboard</h1>
                <p>Welcome to the Employee Management Portal.</p>
            </div>

            <div className="stats-grid">
                <div className="stat-card">
                    <span>Total Employees</span>
                    <h2>{initialEmployees.length}</h2>
                </div>

                <div className="stat-card">
                    <span>Total Departments</span>
                    <h2>{departments.length}</h2>
                </div>
            </div>

            <div className="content-card">
                <h2>Recent Employees</h2>

                {initialEmployees.slice(0, 5).map((employee) => (
                    <div className="recent-item" key={employee.id}>
                        <div>
                            <h3>{employee.name}</h3>
                            <p>{employee.position}</p>
                        </div>

                        <Link to={`/employees/${employee.id}`}>
                            View Details
                        </Link>
                    </div>
                ))}
            </div>

            <div className="quick-links">
                <Link to="/employees">View All Employees</Link>
                <Link to="/employees/new">Add Employee</Link>
                <Link to="/departments">View Departments</Link>
            </div>
        </div>
    );
}

export default Dashboard;
