import { NavLink } from "react-router-dom";

import "../styles/NavBar.css";

function NavBar({onPageChange}) {
    return (
        <div id="navbar">
                <NavLink to="/" onClick={() => onPageChange("Dashboard")}>
                    <div>
                        Dashboard
                    </div>
                </NavLink>
                <NavLink to="/courses" onClick={() => onPageChange("Courses")}>
                    <div>
                        Courses
                    </div>
                </NavLink>
                <NavLink to="/assignments" onClick={() => onPageChange("Assignments")}>
                    <div>
                        Assignments
                    </div>
                </NavLink>
        </div>
    )
}

export default NavBar;