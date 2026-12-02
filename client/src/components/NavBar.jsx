import { NavLink } from "react-router-dom";

function NavBar() {
    return (
        <div id="navbar">
                <NavLink to="/">
                    <div>
                        Dashboard
                    </div>
                </NavLink>
                <NavLink to="/courses">
                    <div>
                        Courses
                    </div>
                </NavLink>
                <NavLink to="/assignments">
                    <div>
                        Assignments
                    </div>
                </NavLink>
        </div>
    )
}

export default NavBar;