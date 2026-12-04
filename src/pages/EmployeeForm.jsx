
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { departments } from "../data/employees";

const initialForm = {
    name: "",
    email: "",
    position: "",
    departmentId: "",
    salary: ""
};

function EmployeeForm({ employees, onAdd, onUpdate }) {
    const { id } = useParams();
    const navigate = useNavigate();

    const isEditing = Boolean(id);

    const [formData, setFormData] = useState(initialForm);
    const [error, setError] = useState("");

    useEffect(() => {
        if (isEditing) {
            const employee = employees.find(
                (item) => item.id === Number(id)
            );

            if (employee) {
                setFormData({
                    name: employee.name,
                    email: employee.email,
                    position: employee.position,
                    departmentId: String(employee.departmentId),
                    salary: String(employee.salary)
                });
            }
        } else {
            setFormData(initialForm);
        }
    }, [id, isEditing, employees]);

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    }

    function handleSubmit(event) {
        event.preventDefault();

        const employeeData = {
            name: formData.name.trim(),
            email: formData.email.trim(),
            position: formData.position.trim(),
            departmentId: Number(formData.departmentId),
            salary: Number(formData.salary)
        };

        if (
            !employeeData.name ||
            !employeeData.email ||
            !employeeData.position ||
            !employeeData.departmentId ||
            !employeeData.salary
        ) {
            setError("Please complete all fields.");
            return;
        }

        if (isEditing) {
            onUpdate(Number(id), employeeData);
        } else {
            onAdd(employeeData);
        }

        navigate("/employees");
    }

    return (
        <div>
            <div className="page-heading">
                <div>
                    <h1>{isEditing ? "Edit Employee" : "Add Employee"}</h1>
                    <p>
                        {isEditing
                            ? "Update employee information."
                            : "Enter information to register a new employee."}
                    </p>
                </div>

                <Link to="/employees">Back to Employees</Link>
            </div>

            <div className="content-card">
                {error && <div className="error">{error}</div>}

                {isEditing && !employees.some(
                    (employee) => employee.id === Number(id)
                ) ? (
                    <p>Employee not found.</p>
                ) : (
                    <form onSubmit={handleSubmit}>
                        <div className="form-grid">
                            <div>
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div>
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div>
                                <label>Position</label>
                                <input
                                    type="text"
                                    name="position"
                                    value={formData.position}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div>
                                <label>Department</label>
                                <select
                                    name="departmentId"
                                    value={formData.departmentId}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select Department</option>

                                    {departments.map((department) => (
                                        <option
                                            key={department.id}
                                            value={department.id}
                                        >
                                            {department.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label>Salary (PKR)</label>
                                <input
                                    type="number"
                                    name="salary"
                                    value={formData.salary}
                                    onChange={handleChange}
                                    min="1"
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-actions">
                            <button type="submit">
                                {isEditing ? "Update Employee" : "Save Employee"}
                            </button>

                            <Link className="cancel-btn" to="/employees">
                                Cancel
                            </Link>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
}

export default EmployeeForm;
