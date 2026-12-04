
import { NavLink, Outlet } from "react-router-dom";

function MainLayout() {
    return (
        <div className="app-layout">
            <aside className="sidebar">
                <h2 className="logo">Employee Portal</h2>

                <nav>
                    <NavLink to="/" end>
                        Dashboard
                    </NavLink>

                    <NavLink to="/employees">
                        Employees
                    </NavLink>

                    <NavLink to="/departments">
                        Departments
                    </NavLink>
                </nav>
            </aside>

            <div className="main-area">
                <header className="topbar">
                    <h3>Management System</h3>
                    <span>Admin Panel</span>
                </header>

                <main className="page-content">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default MainLayout;
