
import { Link } from "react-router-dom";

function Home() {
    return (
        <div className="home-page">
            <section className="hero-section">
                <div className="hero-content">
                    <p className="welcome-text">WELCOME TO SPIRO</p>

                    <h1>SPIRO GO CONNECT</h1>

                    <h2>Your Journey, Our Connection.</h2>

                    <p>
                        Manage riders, customers, service types, stands
                        and ride requests in one convenient platform.
                    </p>

                    <Link to="/ride-requests" className="primary-button">
                        View Ride Requests
                    </Link>
                </div>
            </section>

            <section className="home-information">
                <h2>Our Platform</h2>

                <p>
                    SPIRO GO CONNECT helps manage daily transportation
                    activities by connecting customers, riders and
                    operational services.
                </p>
            </section>
        </div>
    );
}

export default Home;
