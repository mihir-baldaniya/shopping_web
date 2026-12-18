// React Hooks
import { useEffect, useState } from "react";

// HTTP Request Library
import axios from "axios";

// React Bootstrap Components
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";

// React Router Components and Hooks
import { Outlet, useNavigate } from "react-router-dom";

// Custom Components
import StoreNavbar from "../components/StoreNavbar";

// API and Authentication Configuration
const API_URL = import.meta.env.VITE_API_URL;
const TOKEN_KEY = import.meta.env.VITE_TOKEN_KEY;

// Main Website Layout Component
function Home() {

  // Navigate between website pages
  const navigate = useNavigate();

  // Store the login token and profile details
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [user, setUser] = useState(null);
  const [loadingProfile, setLoadingProfile] = useState(Boolean(token));
  const [profileError, setProfileError] = useState("");
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  // Load the user's profile when a token is available
  useEffect(() => {

    // Stop profile loading when no authentication token is available
    if (!token) {
      setLoadingProfile(false);
      return;
    }

    // Track whether the current profile request is still active
    let active = true;

    // Enable profile loading and clear previous errors
    setLoadingProfile(true);
    setProfileError("");

    // Retrieve the user's profile using the authentication token
    axios
      .post(`${API_URL}/user/myprofile`, { token })
      .then((response) => {

        // Ignore the response if the request is no longer active
        if (!active) return;

        // Store the user profile after a successful API response
        if (response.data.status && response.data.data) {
          setUser(response.data.data);
        } else {

          // Display an error if the profile could not be retrieved
          setProfileError("Could not load your profile.");
        }
      })
      .catch((error) => {

        // Ignore errors from inactive profile requests
        if (!active) return;

        // Remove a token that is invalid or belongs to a missing user
        if ([401, 403, 404].includes(error.response?.status)) {
          localStorage.removeItem(TOKEN_KEY);
          setToken(null);
          setUser(null);
        } else {

          // Display a general profile loading error
          setProfileError("Could not load your profile.");
        }
      })
      .finally(() => {

        // Reset the loading state only if the request is still active
        if (active) setLoadingProfile(false);
      });

    // Ignore the response if the token changes before the request finishes
    return () => {
      active = false;
    };
  }, [token]);

  // Save the token received after login
  function login(newToken) {

    // Store the authentication token in the browser's local storage
    localStorage.setItem(TOKEN_KEY, newToken);

    // Clear the previous profile and prepare to load the new profile
    setUser(null);
    setLoadingProfile(true);

    // Update the token state to trigger the profile API request
    setToken(newToken);
  }

  // Open the logout confirmation popup
  function requestLogout() {
    setShowLogoutConfirm(true);
  }

  // Close the logout confirmation popup
  function cancelLogout() {
    setShowLogoutConfirm(false);
  }

  // Clear login data after the user confirms logout
  function confirmLogout() {

    // Remove the authentication token from local storage
    localStorage.removeItem(TOKEN_KEY);

    // Reset authentication and profile states
    setToken(null);
    setUser(null);
    setProfileError("");
    setLoadingProfile(false);

    // Close the logout confirmation popup
    setShowLogoutConfirm(false);

    // Redirect the user to the account page
    navigate("/account");
  }

  // Render the main website layout
  return (
    <>

      {/* Display the shared navbar with authentication and profile data */}
      <StoreNavbar
        user={user}
        token={token}
        onRequestLogout={requestLogout}
      />

      {/* Render child routes and share authentication data with child pages */}
      <Outlet
        context={{
          user,
          token,
          loadingProfile,
          profileError,
          login,
          requestLogout,
        }}
      />

      {/* Ask for confirmation before clearing login data */}
      <Modal
        className="logout-confirm-modal"
        show={showLogoutConfirm}
        onHide={cancelLogout}
        centered
      >

        {/* Logout confirmation popup heading */}
        <Modal.Header closeButton>
          <Modal.Title>Log out?</Modal.Title>
        </Modal.Header>

        {/* Display the logout confirmation message */}
        <Modal.Body>
          Are you sure you want to log out of your account?
        </Modal.Body>

        {/* Logout confirmation actions */}
        <Modal.Footer>

          {/* Cancel logout and keep the user logged in */}
          <Button
            className="logout-cancel-button"
            onClick={cancelLogout}
          >
            No, Stay
          </Button>

          {/* Confirm logout and clear authentication data */}
          <Button
            className="logout-action-button"
            onClick={confirmLogout}
          >
            Yes, Logout
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

// Export the Home layout component
export default Home;