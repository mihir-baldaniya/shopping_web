// React Hooks
import { useEffect, useState } from "react";

// HTTP Request Library
import axios from "axios";

// React Router Components and Hooks
import { Link, useNavigate, useParams } from "react-router-dom";

// React Bootstrap Components
import Alert from "react-bootstrap/Alert";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";

// Product Details Page Stylesheet
import "../assets/css/ProductDetailsPage.css";

// API Configuration
const API_URL = import.meta.env.VITE_API_URL;

// Product Details Page Component
function ProductDetailsPage() {

  // Get the product key from the URL
  const { productKey } = useParams();

  // Navigate between website pages
  const navigate = useNavigate();

  // Store the product and page status
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Control the confirmation popups
  const [showUpdateConfirm, setShowUpdateConfirm] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Track inquiry submission
  const [inquirySent, setInquirySent] = useState(false);
  const [inquiryWarning, setInquiryWarning] = useState("");
  const [inquiryError, setInquiryError] = useState("");
  const [sendingInquiry, setSendingInquiry] = useState(false);

  // Load the Razorpay Checkout SDK dynamically
   const loadRazorpayScript = () => {
  return new Promise((resolve) => {

    // Create a script element for the Razorpay SDK
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'; // Updated URL

    // Return the script loading status
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);

    // Add the Razorpay script to the document
    document.body.appendChild(script);
  });
};

// Handle the complete Razorpay payment process
const handlePayment = async ()=>{

  // Convert the integer product price from rupees to paise
  let amount = parseInt(product.price) * 100;

  // Load the Razorpay SDK before starting the payment
 const isLoaded = await loadRazorpayScript();

    // Stop the payment process if the SDK fails to load
    if (!isLoaded) {
      alert('Razorpay SDK failed to load. Check your internet connection.');
      return;
    }

      try {
      // Step 1: Create order on the backend (e.g., ₹500)
      const { data: order } = await axios.post(`${API_URL}/pay/createOrder`, {
        amount: amount,
      });

      // Step 2: Configure Razorpay options
      const options = {

        // Razorpay public key and order configuration
          key: import.meta.env.VITE_RAZORPAY_KEY_ID,   // Enter the Key ID generated from the Dashboard
        amount: order.amount,
        currency: order.currency,
        name: 'Karon Store',
        description: 'Order Payment',
        order_id: order.id, 

        // Handle the payment response returned by Razorpay
        handler: async function (response) {
          // Step 3: Verify payment on the backend
          try {

            // Send payment identifiers and signature for backend verification
            const verifyRes = await axios.post(`${API_URL}/pay/verifyPayment`, {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });

            //EMAIL - ORDER SUCCESS
            // API

            // Display the payment verification response message
            alert(verifyRes.data.message);
          } catch (err) {

            // Display an error if payment verification fails
            alert('Payment verification failed.');
          }
        },

        // Pre-fill customer details in the payment popup
        prefill: {
          name: 'Customer Name',
          email: 'customer@example.com',
          contact: '9999999999',
        },

        // Configure the Razorpay Checkout theme
        theme: {
          color: '#3399cc',
        },
      };

      // Step 4: Open Razorpay Checkout modal
      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
    } catch (error) {

      // Log errors that occur while initiating the payment
      console.error('Error initiating payment:', error);
    }


}


  // Find the product using its product key
  useEffect(() => {

    // Enable the loading state and clear previous errors
    setLoading(true);
    setError("");

    // Retrieve all products from the backend API
    axios
      .get(`${API_URL}/product`)
      .then((response) => {

        // Find the product matching the key received from the URL
        const selectedProduct = response.data.data.find(
          (item) => String(item.productKey) === productKey,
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
  }, [productKey]);

  // Open the update form after confirmation
  function openUpdateForm() {

    // Close the update confirmation popup
    setShowUpdateConfirm(false);

    // Navigate to the selected product's update page
    navigate(`/products/${encodeURIComponent(productKey)}/edit`);
  }

  // Delete the product after confirmation
  function deleteProduct() {

    // Enable the deleting state and clear previous errors
    setIsDeleting(true);
    setError("");

    // Send the delete request using the selected product key
    axios
      .delete(`${API_URL}/product/${encodeURIComponent(productKey)}`)
      .then((response) => {

        // Handle unsuccessful product deletion responses
        if (!response.data.status) {
          throw new Error(response.data.message || "Could not delete product.");
        }

        // Redirect to the products page after successful deletion
        navigate("/products");
      })
      .catch((error) => {

        // Display the API error message or a fallback message
        setError(
          error.response?.data?.message ||
          error.message ||
          "Could not delete product.",
        );

        // Close the delete confirmation popup when deletion fails
        setShowDeleteConfirm(false);
      })
      .finally(() => {

        // Reset the deleting state after the request completes
        setIsDeleting(false);
      });
  }

  // Send visitor details and the current product key
  function handleInquiry(event) {

    // Prevent the default form submission and page reload
    event.preventDefault();

    // Collect visitor details from the submitted inquiry form
    const form = event.currentTarget;
    const formData = new FormData(form);

    // Prepare inquiry data with visitor and product information
    const inquiry = {
      name: formData.get("name"),
      email: formData.get("email"),
      description: formData.get("description"),
      product_name: product.name,
      product_key: product.productKey,
    };

    // Enable the sending state and reset previous inquiry messages
    setSendingInquiry(true);
    setInquirySent(false);
    setInquiryWarning("");
    setInquiryError("");

    // Send the product inquiry to the backend API
    axios
      .post(`${API_URL}/inquiry`, inquiry)
      .then((response) => {

        // Handle successful inquiry responses
        if (response.data.status) {

          // Clear the inquiry form after successful submission
          form.reset();

          // Display a success message or warning based on the API response
          if (response.data.message === "Inquiry created") {
            setInquirySent(true);
          } else {
            setInquiryWarning(response.data.message);
          }
        } else {

          // Display the inquiry failure message
          setInquiryError(response.data.message || "Could not send inquiry.");
        }
      })
      .catch((error) => {

        // Handle errors returned by the inquiry API
        setInquiryError(
          error.response?.data?.message ||
          error.message ||
          "Could not save inquiry.",
        );
      })
      .finally(() => {

        // Reset the sending state after the request completes
        setSendingInquiry(false);
      });
  }

  // Render the product details page
  return (
    <main className="product-details-page">

      {/* Navigate back to the products listing page */}
      <Link to="/products" className="product-details-back">
        ← Back to items
      </Link>

      {/* Display loading, missing-product message, or product details */}
      {loading ? (
        <p>Loading product...</p>
      ) : !product ? (
        <Alert variant="warning">{error || "Product not found."}</Alert>
      ) : (
        <>

          {/* Display product-related errors when available */}
          {error && <Alert variant="danger">{error}</Alert>}

          {/* Product image and details */}
          <article className="product-details-card">

            {/* Display the product image or a fallback placeholder */}
            <div className="product-details-media">
              {product.imageUrl ? (
                <img src={`${API_URL}${product.imageUrl}`} alt={product.name} />
              ) : (
                <div className="product-details-placeholder">
                  Image unavailable
                </div>
              )}
            </div>

            {/* Product information section */}
            <div className="product-details-content">

              {/* Display the product category */}
              <span className="product-details-category">
                {product.category}
              </span>

              {/* Display the product name */}
              <h1>{product.name}</h1>

              {/* Display the product price in Indian number format */}
              <strong className="product-details-price">
                ₹{Number(product.price).toLocaleString("en-IN")}
              </strong>

              {/* Display the product description or a fallback message */}
              <div className="product-details-section">
                <h2>Description</h2>
                <p>{product.description || "No description available."}</p>
              </div>
              <div className="product-details-actions">

                {/* Keep your existing update and delete icon buttons here */}
              </div>

              {/* Update and delete icon buttons */}

              <div className="product-details-actions">

                {/* Start the Razorpay payment process */}
                <button
                  type="button"
                  className="product-payment-button"
                  onClick={() => handlePayment()}
                >
                  Pay now
                </button>

                {/* Open the product update confirmation popup */}
                <button
                  type="button"
                  className="product-detail-icon-button"
                  aria-label={`Update ${product.name}`}
                  title="Update product"
                  onClick={() => setShowUpdateConfirm(true)}
                >

                  {/* Update product SVG icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 640 640"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M129.9 292.5C143.2 199.5 223.3 128 320 128C373 128 421 149.5 455.8 184.2C456 184.4 456.2 184.6 456.4 184.8L464 192L416.1 192C398.4 192 384.1 206.3 384.1 224C384.1 241.7 398.4 256 416.1 256L544.1 256C561.8 256 576.1 241.7 576.1 224L576.1 96C576.1 78.3 561.8 64 544.1 64C526.4 64 512.1 78.3 512.1 96L512.1 149.4L500.8 138.7C454.5 92.6 390.5 64 320 64C191 64 84.3 159.4 66.6 283.5C64.1 301 76.2 317.2 93.7 319.7C111.2 322.2 127.4 310 129.9 292.6zM573.4 356.5C575.9 339 563.7 322.8 546.3 320.3C528.9 317.8 512.6 330 510.1 347.4C496.8 440.4 416.7 511.9 320 511.9C267 511.9 219 490.4 184.2 455.7C184 455.5 183.8 455.3 183.6 455.1L176 447.9L223.9 447.9C241.6 447.9 255.9 433.6 255.9 415.9C255.9 398.2 241.6 383.9 223.9 383.9L96 384C87.5 384 79.3 387.4 73.3 393.5C67.3 399.6 63.9 407.7 64 416.3L65 543.3C65.1 561 79.6 575.2 97.3 575C115 574.8 129.2 560.4 129 542.7L128.6 491.2L139.3 501.3C185.6 547.4 249.5 576 320 576C449 576 555.7 480.6 573.4 356.5z" />
                  </svg>
                </button>

                {/* Open the product delete confirmation popup */}
                <button
                  type="button"
                  className="product-detail-icon-button"
                  aria-label={`Delete ${product.name}`}
                  title="Delete product"
                  onClick={() => setShowDeleteConfirm(true)}
                >

                  {/* Delete product SVG icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 640 640"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M232.7 69.9L224 96L128 96C110.3 96 96 110.3 96 128C96 145.7 110.3 160 128 160L512 160C529.7 160 544 145.7 544 128C544 110.3 529.7 96 512 96L416 96L407.3 69.9C402.9 56.8 389.7 48 376.9 48L263.1 48C249.3 48 237.1 56.8 232.7 69.9zM512 208L128 208L149.1 531.1C150.7 556.4 171.7 576 197 576L443 576C468.3 576 489.3 556.4 490.9 531.1L512 208z" />
                  </svg>
                </button>
              </div>
            </div>
          </article>

          {/* Inquiry form: only visitor details appear as inputs */}
          <section className="product-inquiry">

            {/* Inquiry section heading and introduction */}
            <h2>Inquire about this product</h2>
            <p>Have a question? Enter your details below.</p>

            {/* Display the inquiry success message */}
            {inquirySent && (
              <Alert variant="success" role="status">
                Your inquiry has been sent.
              </Alert>
            )}

            {/* Display inquiry warnings returned by the API */}
            {inquiryWarning && (
              <Alert variant="warning" role="status">
                {inquiryWarning}
              </Alert>
            )}

            {/* Display inquiry submission errors */}
            {inquiryError && (
              <Alert variant="danger" role="alert">
                {inquiryError}
              </Alert>
            )}

            {/* Submit visitor details for the current product */}
            <Form onSubmit={handleInquiry}>

              {/* Visitor name input */}
              <Form.Group className="mb-3" controlId="inquiryName">
                <Form.Label>Name</Form.Label>
                <Form.Control
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                />
              </Form.Group>

              {/* Visitor email input */}
              <Form.Group className="mb-3" controlId="inquiryEmail">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                />
              </Form.Group>

              {/* Visitor inquiry description input */}
              <Form.Group className="mb-4" controlId="inquiryDescription">
                <Form.Label>Details</Form.Label>
                <Form.Control
                  name="description"
                  as="textarea"
                  rows={4}
                  placeholder="What would you like to know?"
                  required
                />
              </Form.Group>

              {/* Prevent repeated submissions while sending the inquiry */}
              <Button type="submit" disabled={sendingInquiry}>
                {sendingInquiry ? "Sending..." : "Submit"}
              </Button>
            </Form>
          </section>

          {/* Update confirmation */}
          <Modal
            className="product-details-modal"
            show={showUpdateConfirm}
            onHide={() => setShowUpdateConfirm(false)}
            centered
          >

            {/* Update confirmation popup heading */}
            <Modal.Header closeButton>
              <Modal.Title>Update product?</Modal.Title>
            </Modal.Header>

            {/* Display the update confirmation message */}
            <Modal.Body>
              Are you sure you want to update <strong>{product.name}</strong>?
            </Modal.Body>

            {/* Update confirmation actions */}
            <Modal.Footer>

              {/* Cancel the product update */}
              <Button
                className="confirm-cancel-button"
                onClick={() => setShowUpdateConfirm(false)}
              >
                No
              </Button>

              {/* Confirm and navigate to the product update form */}
              <Button
                className="confirm-action-button"
                onClick={openUpdateForm}
              >
                Yes, Update
              </Button>
            </Modal.Footer>
          </Modal>

          {/* Delete confirmation */}
          <Modal
            className="product-details-modal"
            show={showDeleteConfirm}
            onHide={() => {
              if (!isDeleting) setShowDeleteConfirm(false);
            }}
            centered
          >

            {/* Disable the close button while deleting the product */}
            <Modal.Header closeButton={!isDeleting}>
              <Modal.Title>Delete product?</Modal.Title>
            </Modal.Header>

            {/* Display the delete confirmation message */}
            <Modal.Body>
              Are you sure you want to delete <strong>{product.name}</strong>?
            </Modal.Body>

            {/* Delete confirmation actions */}
            <Modal.Footer>

              {/* Cancel deletion when no delete request is active */}
              <Button
                className="confirm-cancel-button"
                disabled={isDeleting}
                onClick={() => setShowDeleteConfirm(false)}
              >
                No
              </Button>

              {/* Confirm deletion and prevent repeated delete requests */}
              <Button
                className="confirm-action-button"
                disabled={isDeleting}
                onClick={deleteProduct}
              >
                {isDeleting ? "Deleting..." : "Yes, Delete"}
              </Button>
            </Modal.Footer>
          </Modal>
        </>
      )}
    </main>
  );
}

// Export the ProductDetailsPage component
export default ProductDetailsPage;