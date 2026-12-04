
import { useState } from "react";
import { BrowserRouter } from "react-router-dom";

import { initialEmployees } from "./data/employees";
import AppRoutes from "./routes/AppRoutes";

function App() {
    const [employees, setEmployees] = useState(initialEmployees);

    function handleAdd(employeeData) {
        const newEmployee = {
            ...employeeData,
            id: Math.max(0, ...employees.map((employee) => employee.id)) + 1
        };

        setEmployees((previous) => [
            ...previous,
            newEmployee
        ]);
    }

    function handleUpdate(id, updatedData) {
        setEmployees((previous) =>
            previous.map((employee) =>
                employee.id === id
                    ? { ...employee, ...updatedData }
                    : employee
            )
        );
    }

    function handleDelete(id) {
        setEmployees((previous) =>
            previous.filter((employee) => employee.id !== id)
        );
    }

    return (
        <BrowserRouter>
            <AppRoutes
                employees={employees}
                onAdd={handleAdd}
                onUpdate={handleUpdate}
                onDelete={handleDelete}
            />
        </BrowserRouter>
    );
}

export default App;
