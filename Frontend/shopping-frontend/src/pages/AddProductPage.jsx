// React Hooks
import { useEffect, useState } from "react";

// HTTP Request Library
import axios from "axios";

// React Router Components and Hooks
import { Link, useNavigate, useParams } from "react-router-dom";

// React Bootstrap Components
import Alert from "react-bootstrap/Alert";
import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";

// Add Product Page Stylesheet
import "../assets/css/AddProductPage.css";

// API Configuration
const API_URL = import.meta.env.VITE_API_URL;

// Add and Update Product Page Component
function AddProductPage() {

  // Get the product key from the URL
  const { productKey } = useParams();

  // Navigate between website pages
  const navigate = useNavigate();

  // Determine whether the form is in insert or update mode
  const isEditing = Boolean(productKey);

  // Store the product and form status
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Load the product details when opening the update form
  useEffect(() => {

    // Reset product data when opening the insert form
    if (!isEditing) {
      setProduct(null);
      setLoading(false);
      return;
    }

    // Enable the loading state and clear previous errors
    setLoading(true);
    setError("");

    // Retrieve all products from the backend API
    axios
      .get(`${API_URL}/product`)
      .then((response) => {

        // Find the selected product using its product key
        const selectedProduct = response.data.data.find(
          (item) => String(item.productKey) === productKey
        );

        // Store the selected product or null if not found
        setProduct(selectedProduct || null);
      })
      .catch(() => {

        // Display an error if product details cannot be loaded
        setError("Could not load product.");
      })
      .finally(() => {

        // Reset the loading state after the request completes
        setLoading(false);
      });
  }, [isEditing, productKey]);

  // Insert a new product or update the selected product
  function handleSubmit(event) {

    // Prevent the default form submission and page reload
    event.preventDefault();

    // Collect product details and image from the submitted form
    const formData = new FormData(event.currentTarget);

    // The product key cannot be changed during an update
    if (isEditing) {
      formData.delete("productKey");

      // Keep the current image if no replacement was selected
      if (!formData.get("image")?.name) {
        formData.delete("image");
      }
    }

    // Enable the saving state and clear previous errors
    setSaving(true);
    setError("");

    // Use PUT for updating a product and POST for inserting a product
    const request = isEditing
      ? axios.put(
          `${API_URL}/product/${encodeURIComponent(productKey)}`,
          formData
        )
      : axios.post(`${API_URL}/product`, formData);

    // Handle the product insert or update API response
    request
      .then((response) => {

        // Handle unsuccessful API responses
        if (!response.data.status) {
          throw new Error(response.data.message || "Could not save product.");
        }

        // Redirect to the products page after successful submission
        navigate("/products");
      })
      .catch((error) => {

        // Display the API error message or a fallback message
        setError(
          error.response?.data?.message ||
            error.message ||
            "Could not save product."
        );
      })
      .finally(() => {

        // Reset the saving state after the request completes
        setSaving(false);
      });
  }

  // Render the product insert or update page
  return (
    <main className="add-product-page">
      <Container>

        {/* Navigate back to the products listing page */}
        <Link to="/products" className="add-product-back">

          {/* Back arrow SVG icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 640 640"
            aria-hidden="true"
            focusable="false"
          >
            <path
              fill="rgb(75, 96, 132)"
              d="M73.4 297.4C60.9 309.9 60.9 330.2 73.4 342.7L233.4 502.7C245.9 515.2 266.2 515.2 278.7 502.7C291.2 490.2 291.2 469.9 278.7 457.4L173.3 352L544 352C561.7 352 576 337.7 576 320C576 302.3 561.7 288 544 288L173.3 288L278.7 182.6C291.2 170.1 291.2 149.8 278.7 137.3C266.2 124.8 245.9 124.8 233.4 137.3L73.4 297.3z"
            />
          </svg>
          Back to products
        </Link>

        {/* Display the page heading based on the current form mode */}
        <div className="add-product-heading">
          <h1>{isEditing ? "Update Product" : "Insert Product"}</h1>
          <p>
            {isEditing
              ? "Edit the product details below."
              : "Add the product details and choose an image."}
          </p>
        </div>

        {/* Show loading, a missing-product message, or the form */}
        {loading ? (
          <p>Loading product...</p>
        ) : isEditing && !product ? (
          <Alert variant="warning">{error || "Product not found."}</Alert>
        ) : (
          <div className="add-product-panel">

            {/* Display form submission errors when available */}
            {error && <Alert variant="danger">{error}</Alert>}

            {/* Product form shared between insert and update modes */}
            <Form key={productKey || "new"} onSubmit={handleSubmit}>

              {/* Responsive layout for product form fields */}
              <Row className="g-3">

                {/* Product name input with existing value in update mode */}
                <Col md={8}>
                  <Form.Group controlId="productName">
                    <Form.Label>Product name</Form.Label>
                    <Form.Control
                      name="name"
                      defaultValue={isEditing ? product.name : ""}
                      required
                    />
                  </Form.Group>
                </Col>

                {/* Product key input that cannot be edited during an update */}
                <Col md={4}>
                  <Form.Group controlId="productKey">
                    <Form.Label>Product key</Form.Label>
                    <Form.Control
                      name="productKey"
                      defaultValue={isEditing ? product.productKey : ""}
                      readOnly={isEditing}
                      required
                    />
                  </Form.Group>
                </Col>

                {/* Product category input */}
                <Col md={6}>
                  <Form.Group controlId="productCategory">
                    <Form.Label>Category</Form.Label>
                    <Form.Control
                      name="category"
                      defaultValue={isEditing ? product.category : ""}
                      required
                    />
                  </Form.Group>
                </Col>

                {/* Product price input with non-negative decimal values */}
                <Col md={6}>
                  <Form.Group controlId="productPrice">
                    <Form.Label>Price (₹)</Form.Label>
                    <Form.Control
                      name="price"
                      type="number"
                      min="0"
                      step="0.01"
                      defaultValue={isEditing ? product.price : ""}
                      required
                    />
                  </Form.Group>
                </Col>

                {/* Optional product description input */}
                <Col xs={12}>
                  <Form.Group controlId="productDescription">
                    <Form.Label>Description</Form.Label>
                    <Form.Control
                      name="description"
                      as="textarea"
                      rows={3}
                      defaultValue={isEditing ? product.description || "" : ""}
                    />
                  </Form.Group>
                </Col>

                {/* Image upload is required for insertion and optional for updates */}
                <Col xs={12}>
                  <Form.Group controlId="productImage">
                    <Form.Label>
                      {isEditing ? "Replace image (optional)" : "Product image"}
                    </Form.Label>
                    <Form.Control
                      name="image"
                      type="file"
                      accept="image/*"
                      required={!isEditing}
                    />
                  </Form.Group>
                </Col>
              </Row>

              {/* Product form submission actions */}
              <div className="add-product-actions">

                {/* Disable the submit button while saving the product */}
                <Button type="submit" disabled={saving}>
                  {saving
                    ? "Saving..."
                    : isEditing
                      ? "Update Product"
                      : "Insert Product"}
                </Button>
              </div>
            </Form>
          </div>
        )}
      </Container>
    </main>
  );
}

// Export the AddProductPage component
export default AddProductPage;