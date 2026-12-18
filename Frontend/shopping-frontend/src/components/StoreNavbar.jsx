// React Hooks
import { useEffect, useRef, useState } from "react";

// React Bootstrap Components
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";

// React Router Components and Hooks
import { Link, NavLink, useNavigate } from "react-router-dom";

// Navbar Stylesheet
import "../assets/css/StoreNavbar.css";

// Store Navbar Component
function StoreNavbar({ user, token, onRequestLogout }) {

  // Navigate between website pages
  const navigate = useNavigate();

  // Reference the profile container to detect outside clicks
  const profileRef = useRef(null);

  // Control the profile preview and expanded card
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);

  // Close the profile card
  function closeProfile() {
    setOpen(false);
    setExpanded(false);
  }

  // Close the card when clicking outside or pressing Escape
  useEffect(() => {

    // Detect clicks outside the profile container
    function closeWhenClickingOutside(event) {
      if (!profileRef.current?.contains(event.target)) {
        closeProfile();
      }
    }

    // Close the profile card when the Escape key is pressed
    function closeOnEscape(event) {
      if (event.key === "Escape") {
        closeProfile();
      }
    }

    // Register mouse and keyboard event listeners
    document.addEventListener("pointerdown", closeWhenClickingOutside);
    document.addEventListener("keydown", closeOnEscape);

    // Remove event listeners when the component unmounts
    return () => {
      document.removeEventListener("pointerdown", closeWhenClickingOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  // Open the account page or toggle the full profile card
  function handleProfileClick() {

    // Redirect unauthenticated users to the account page
    if (!token || !user) {
      navigate("/account");
      return;
    }

    // Toggle the expanded profile card
    if (expanded) {
      closeProfile();
    } else {
      setOpen(true);
      setExpanded(true);
    }
  }

  // Ask the Home layout to show the logout confirmation
  function handleLogout() {
    closeProfile();
    onRequestLogout();
  }

  // Prepare the name displayed in the profile card
  const fullName = user
    ? `${user.firstName} ${user.lastName}`.trim()
    : "";

  // Render the store navigation bar
  return (
    <Navbar expand="md" className="store-navbar">
      <Container fluid className="store-navbar-inner">

        {/* Website brand and products page link */}
        <Navbar.Brand as={NavLink} to="/products" className="store-brand">
          Shopping
        </Navbar.Brand>

        {/* Toggle navigation on smaller screens */}
        <Navbar.Toggle aria-controls="store-navigation" />

        {/* Main navigation menu */}
        <Navbar.Collapse id="store-navigation" className="store-navigation">
          <Nav className="store-nav">

            {/* Navigate to the products listing page */}
            <Nav.Link as={NavLink} to="/products" className="store-nav-link">
              Items
            </Nav.Link>

            {/* Navigate to the add product page */}
            <Nav.Link
              as={NavLink}
              to="/products/new"
              className="store-nav-link"
            >
              Add Product
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>

        {/* Profile container with hover preview controls */}
        <div
          className="store-profile-wrap"
          ref={profileRef}
          onMouseEnter={() => {
            if (user) setOpen(true);
          }}
          onMouseLeave={() => {
            if (!expanded) setOpen(false);
          }}
        >

          {/* Profile button for account access and profile details */}
          <button
            type="button"
            className="store-profile"
            aria-label={user ? "Open your profile" : "Log in or register"}
            aria-expanded={open}
            aria-controls={user ? "store-profile-card" : undefined}
            onClick={handleProfileClick}
          >

            {/* Profile SVG icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 640 640"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M320 312C386.3 312 440 258.3 440 192C440 125.7 386.3 72 320 72C253.7 72 200 125.7 200 192C200 258.3 253.7 312 320 312zM290.3 368C191.8 368 112 447.8 112 546.3C112 562.7 125.3 576 141.7 576L498.3 576C514.7 576 528 562.7 528 546.3C528 447.8 448.2 368 349.7 368L290.3 368z" />
            </svg>
          </button>

          {/* Show a small preview on hover */}
          {user && open && (
            <div id="store-profile-card" className="store-profile-card">

              {/* Display the user's basic profile information */}
              <strong>{fullName}</strong>
              <span className="store-profile-email">{user.email}</span>

              {/* Show more details after clicking the profile icon */}
              {expanded && (
                <div className="store-profile-more">

                  {/* Display gender only when available */}
                  {user.gender && (
                    <p>
                      <span>Gender</span>
                      <strong>{user.gender}</strong>
                    </p>
                  )}

                  {/* Navigate to the account page and close the profile card */}
                  <Link to="/account" onClick={closeProfile}>
                    View profile
                  </Link>

                  {/* Request logout confirmation */}
                  <button type="button" onClick={handleLogout}>
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </Container>
    </Navbar>
  );
}

// Export the StoreNavbar component
export default StoreNavbar;