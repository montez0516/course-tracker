import { NavLink } from "react-router-dom";

function NavBar() {
    return (
        <div id="navbar">
            <div>
                <NavLink to="/">Dashboard</NavLink>
            </div>
            <div>
                <NavLink to="/courses">Courses</NavLink>
            </div>
            <div>
                <NavLink to="/assignments">Assignments</NavLink>
            </div>
        </div>
    )
}

export default NavBar;