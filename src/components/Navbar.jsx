
import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar">
            <div className="nav-container">
                <Link to="/" className="logo">
                    SPIRO GO CONNECT
                </Link>

                <div className="nav-links">
                    <Link to="/">Home</Link>
                    <Link to="/service-types">Service Types</Link>
                    <Link to="/stands">Stands</Link>
                    <Link to="/customers">Customers</Link>
                    <Link to="/riders">Riders</Link>
                    <Link to="/ride-requests">Ride Requests</Link>
                    <Link to="/feedbacks">Feedback</Link>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
