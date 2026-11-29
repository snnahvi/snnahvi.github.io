import { Link } from "react-router-dom";

// Shown for any address that doesn't match a page
function NotFound() {
    return (
        <div className="not-found">
            <h1>Page not found</h1>
            <p>This page doesn't exist or has moved.</p>
            <p>
                <Link to="/">Go to the homepage</Link>
            </p>
        </div>
    );
}

export default NotFound;