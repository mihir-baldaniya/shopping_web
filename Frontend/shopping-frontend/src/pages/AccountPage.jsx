// React Hooks
import { useState } from "react";

// HTTP Request Library
import axios from "axios";

// React Router Hooks
import { useOutletContext } from "react-router-dom";

// React Bootstrap Components
import Alert from "react-bootstrap/Alert";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";

// Account Page Stylesheet
import "../assets/css/AccountPage.css";

// API Configuration
const API_URL = import.meta.env.VITE_API_URL;

// Account Page Component
function AccountPage() {

  // Get login and profile data from the Home layout
  const {
    user,
    token,
    loadingProfile,
    profileError,
    login,
    requestLogout,
  } = useOutletContext();

  // Control the form and its messages
  const [mode, setMode] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  // Switch between login and registration
  function changeMode(nextMode) {

    // Update the current form mode
    setMode(nextMode);

    // Reset password visibility and form messages
    setShowPassword(false);
    setError("");
    setNotice("");
  }

  // Send registration details to the API
  function handleRegister(event) {

    // Prevent the default form submission and page reload
    event.preventDefault();

    // Collect registration details from the submitted form
    const formData = new FormData(event.currentTarget);
    const newUser = {
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      email: formData.get("email"),
      gender: formData.get("gender"),
      password: formData.get("password"),
    };

    // Enable the saving state and clear previous messages
    setSaving(true);
    setError("");
    setNotice("");

    // Send the registration request to the backend API
    axios
      .post(`${API_URL}/user/register`, newUser)
      .then((response) => {

        // Switch to the login form after successful registration
        if (response.data.status) {
          setMode("login");
          setShowPassword(false);
          setNotice("Account created. Please log in.");
        } else {

          // Display the registration failure message
          setError(response.data.message || "Registration failed.");
        }
      })
      .catch((error) => {

        // Handle errors returned by the registration API
        setError(error.response?.data?.message || "Registration failed.");
      })
      .finally(() => {

        // Reset the saving state after the request completes
        setSaving(false);
      });
  }

  // Send login details to the API
  function handleLogin(event) {

    // Prevent the default form submission and page reload
    event.preventDefault();

    // Collect login credentials from the submitted form
    const formData = new FormData(event.currentTarget);
    const credentials = {
      email: formData.get("email"),
      password: formData.get("password"),
    };

    // Enable the saving state and clear previous messages
    setSaving(true);
    setError("");
    setNotice("");

    // Send the login request to the backend API
    axios
      .post(`${API_URL}/user/login`, credentials)
      .then((response) => {

        // Complete the login using the received authentication token
        if (response.data.status && response.data.token) {
          login(response.data.token);
        } else {

          // Display the login failure message
          setError(response.data.message || "Login failed.");
        }
      })
      .catch((error) => {

        // Handle errors returned by the login API
        setError(error.response?.data?.message || "Login failed.");
      })
      .finally(() => {

        // Reset the saving state after the request completes
        setSaving(false);
      });
  }

  // Render the account page
  return (
    <main className="account-page">
      <Container className="account-shell">

        {/* Account page branding and visual section */}
        <aside className="account-visual">
          <span className="account-visual-brand">Shopping</span>
          <h2>Manage your shopping account in one place.</h2>
          <div className="account-visual-glow" aria-hidden="true" />
        </aside>

        {/* Main account content section */}
        <section className="account-content">

          {/* Show loading while fetching the logged-in user's profile */}
          {token && loadingProfile && <p>Loading your profile...</p>}

          {/* Show profile after it loads */}
          {token && !loadingProfile && user && (
            <>
              <h1>My Profile</h1>

              {/* Display the logged-in user's account details */}
              <dl className="account-details">

                {/* Display the user's full name */}
                <div>
                  <dt>Name</dt>
                  <dd>{`${user.firstName} ${user.lastName}`.trim()}</dd>
                </div>

                {/* Display the user's email address */}
                <div>
                  <dt>Email</dt>
                  <dd>{user.email}</dd>
                </div>

                {/* Display gender or a fallback value */}
                <div>
                  <dt>Gender</dt>
                  <dd>{user.gender || "—"}</dd>
                </div>
              </dl>

              {/* Request logout confirmation */}
              <Button
                type="button"
                variant="outline-secondary"
                className="account-outline-button"
                onClick={requestLogout}
              >
                Logout
              </Button>
            </>
          )}

          {/* Show an error if the profile could not be loaded */}
          {token && !loadingProfile && !user && (
            <>
              <h1>My Profile</h1>

              {/* Display the profile loading error message */}
              <Alert variant="danger">
                {profileError || "Could not load your profile."}
              </Alert>

              {/* Allow logout when profile loading fails */}
              <Button
                type="button"
                variant="outline-secondary"
                className="account-outline-button"
                onClick={requestLogout}
              >
                Logout
              </Button>
            </>
          )}

          {/* Show login or registration when there is no token */}
          {!token && (
            <>

              {/* Display the heading based on the current form mode */}
              <h1>
                {mode === "login" ? "Welcome back" : "Create an account"}
              </h1>

              {/* Display the introduction based on the current form mode */}
              <p className="account-intro">
                {mode === "login"
                  ? "Log in to see your account."
                  : "Enter your details to get started."}
              </p>

              {/* Display success and error messages when available */}
              {notice && <Alert variant="success">{notice}</Alert>}
              {error && <Alert variant="danger">{error}</Alert>}

              {/* Login form */}
              {mode === "login" && (
                <Form onSubmit={handleLogin}>

                  {/* Login email input */}
                  <Form.Group className="mb-3" controlId="loginEmail">
                    <Form.Label>Email</Form.Label>
                    <Form.Control
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                    />
                  </Form.Group>

                  {/* Login password input */}
                  <Form.Group className="mb-4" controlId="loginPassword">
                    <Form.Label>Password</Form.Label>

                    <div className="account-password-field">

                      {/* Change the input type based on password visibility */}
                      <Form.Control
                        name="password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="current-password"
                        required
                      />

                      {/* Toggle password visibility */}
                      <button
                        type="button"
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                        aria-pressed={showPassword}
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? "Hide" : "Show"}
                      </button>
                    </div>
                  </Form.Group>

                  {/* Submit the login form and prevent repeated submissions */}
                  <Button
                    type="submit"
                    className="account-submit"
                    disabled={saving}
                  >
                    {saving ? "Logging in..." : "Login"}
                  </Button>

                  {/* Switch from login to registration */}
                  <p className="account-switch">
                    New here?{" "}
                    <button
                      type="button"
                      onClick={() => changeMode("register")}
                    >
                      Create an account
                    </button>
                  </p>
                </Form>
              )}

              {/* Registration form */}
              {mode === "register" && (
                <Form onSubmit={handleRegister}>

                  {/* Registration name inputs */}
                  <div className="account-name-row">

                    {/* First name input */}
                    <Form.Group controlId="registerFirstName">
                      <Form.Label>First name</Form.Label>
                      <Form.Control name="firstName" required />
                    </Form.Group>

                    {/* Last name input */}
                    <Form.Group controlId="registerLastName">
                      <Form.Label>Last name</Form.Label>
                      <Form.Control name="lastName" required />
                    </Form.Group>
                  </div>

                  {/* Registration email input */}
                  <Form.Group className="mb-3" controlId="registerEmail">
                    <Form.Label>Email</Form.Label>
                    <Form.Control
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                    />
                  </Form.Group>

                  {/* Registration gender selection */}
                  <Form.Group className="mb-3" controlId="registerGender">
                    <Form.Label>Gender</Form.Label>
                    <Form.Select name="gender" defaultValue="" required>
                      <option value="" disabled>
                        Select gender
                      </option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </Form.Select>
                  </Form.Group>

                  {/* Registration password input */}
                  <Form.Group className="mb-4" controlId="registerPassword">
                    <Form.Label>Password</Form.Label>

                    <div className="account-password-field">

                      {/* Apply password length and visibility settings */}
                      <Form.Control
                        name="password"
                        type={showPassword ? "text" : "password"}
                        minLength={8}
                        maxLength={50}
                        autoComplete="new-password"
                        required
                      />

                      {/* Toggle password visibility */}
                      <button
                        type="button"
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                        aria-pressed={showPassword}
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? "Hide" : "Show"}
                      </button>
                    </div>
                  </Form.Group>

                  {/* Submit the registration form and prevent repeated submissions */}
                  <Button
                    type="submit"
                    className="account-submit"
                    disabled={saving}
                  >
                    {saving ? "Creating account..." : "Create account"}
                  </Button>

                  {/* Switch from registration to login */}
                  <p className="account-switch">
                    Already have an account?{" "}
                    <button
                      type="button"
                      onClick={() => changeMode("login")}
                    >
                      Login
                    </button>
                  </p>
                </Form>
              )}
            </>
          )}
        </section>
      </Container>
    </main>
  );
}

// Export the AccountPage component
export default AccountPage;