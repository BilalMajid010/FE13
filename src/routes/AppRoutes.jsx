
import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import Dashboard from "../pages/Dashboard";
import EmployeeList from "../pages/EmployeeList";
import EmployeeDetails from "../pages/EmployeeDetails";
import EmployeeForm from "../pages/EmployeeForm";
import DepartmentList from "../pages/DepartmentList";
import DepartmentDetails from "../pages/DepartmentDetails";
import NotFound from "../pages/NotFound";

function AppRoutes({ employees, onAdd, onUpdate, onDelete }) {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route path="/" element={<Dashboard />} />

                <Route path="/employees">
                    <Route
                        index
                        element={<EmployeeList employees={employees} />}
                    />

                    <Route
                        path="new"
                        element={
                            <EmployeeForm
                                employees={employees}
                                onAdd={onAdd}
                                onUpdate={onUpdate}
                            />
                        }
                    />

                    <Route
                        path=":id"
                        element={
                            <EmployeeDetails
                                employees={employees}
                                onDelete={onDelete}
                            />
                        }
                    />

                    <Route
                        path=":id/edit"
                        element={
                            <EmployeeForm
                                employees={employees}
                                onAdd={onAdd}
                                onUpdate={onUpdate}
                            />
                        }
                    />
                </Route>

                <Route path="/departments">
                    <Route
                        index
                        element={<DepartmentList employees={employees} />}
                    />

                    <Route
                        path=":id"
                        element={<DepartmentDetails employees={employees} />}
                    />
                </Route>
            </Route>

            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}

export default AppRoutes;
