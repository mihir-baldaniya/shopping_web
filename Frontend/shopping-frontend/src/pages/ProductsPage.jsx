// React Hooks
import { useEffect, useState } from "react";

// HTTP Request Library
import axios from "axios";

// React Router Components
import { Link } from "react-router-dom";

// Products Page Stylesheet
import "../assets/css/ProductsPage.css";

// API Configuration
// const API_URL = process.env.API_KEY;
const API_URL = import.meta.env.VITE_API_URL;

// Products Listing Page Component
function ProductsPage() {

  // Store products and search text
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Filter products by name, category, or price
  const searchQuery = searchTerm.trim().toLowerCase();

  // Find products that match the current search query
  const filteredProducts = products.filter((product) => {
    return (
      String(product.name).toLowerCase().includes(searchQuery) ||
      String(product.category).toLowerCase().includes(searchQuery) ||
      String(product.price).includes(searchQuery)
    );
  });

  // Load products when the page opens
  useEffect(() => {

    // Retrieve all products from the backend API
    axios
      .get(`${API_URL}/product`)
      .then((response) => {

        // Store the products received from the API
        setProducts(response.data.data);
      })
      .catch(() => {

        // Display an error if products cannot be loaded
        setError("Could not load products.");
      })
      .finally(() => {

        // Reset the loading state after the request completes
        setLoading(false);
      });
  }, []);

  // Render the products listing page
  return (
  <>
    <main className="products-page">

      {/* Display loading message while fetching products */}
      {loading ? (
        <p>Loading products...</p>
      ) : (
        <>

          {/* Products page heading and search section */}
          <div className="products-header">
            <h1>All Products</h1>

            {/* Search products by name, category, or price */}
            <div className="product-search">
              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search products..."
                aria-label="Search products by name, category, or price"
              />

              {/* Search SVG icon */}
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path d="m16 16 5 5" />
              </svg>
            </div>
          </div>

          {/* Display the product loading error when available */}
          {error && <p role="alert">{error}</p>}

          {/* Display empty product or search result messages */}
          {products.length === 0 ? (
            <p>No products found.</p>
          ) : filteredProducts.length === 0 ? (
            <p>No products match your search.</p>
          ) : (

            // Display all products matching the search query
            <div className="product-grid">
              {filteredProducts.map((product) => (

                // Render an individual product card
                <article className="product-card" key={product._id}>

                  {/* Display the product image or a fallback placeholder */}
                  <div className="product-media">
                    {product.imageUrl ? (
                      <img
                        className="product-image"
                        src={`${API_URL}${product.imageUrl}`}
                        alt={product.name}
                      />
                    ) : (
                      <div className="product-image-placeholder">
                        Image unavailable
                      </div>
                    )}
                  </div>

                  {/* Product information section */}
                  <div className="product-info">

                    {/* Display the product name and category */}
                    <h2>{product.name}</h2>
                    <p className="product-category">{product.category}</p>

                    {/* Display the description only when available */}
                    {product.description && (
                      <p className="product-description">
                        {product.description}
                      </p>
                    )}

                    {/* Product price and details navigation */}
                    <div className="product-footer">

                      {/* Display the product price in Indian number format */}
                      <strong className="product-price">
                        ₹{Number(product.price).toLocaleString("en-IN")}
                      </strong>

                      {/* Open this product's details page */}
                      <Link
                        className="product-view-link"
                        to={`/products/${encodeURIComponent(product.productKey)}`}
                      >

                        {/* View product SVG icon */}
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 640 640"
                          aria-hidden="true"
                          focusable="false"
                        >
                          <path d="M320 96C239.2 96 174.5 132.8 127.4 176.6C80.6 220.1 49.3 272 34.4 307.7C31.1 315.6 31.1 324.4 34.4 332.3C49.3 368 80.6 420 127.4 463.4C174.5 507.1 239.2 544 320 544C400.8 544 465.5 507.2 512.6 463.4C559.4 419.9 590.7 368 605.6 332.3C608.9 324.4 608.9 315.6 605.6 307.7C590.7 272 559.4 220.1 512.6 176.6C465.5 132.9 400.8 96 320 96zM176 320C176 240.5 240.5 176 320 176C399.5 176 464 240.5 464 320C464 399.5 399.5 464 320 464C240.5 464 176 399.5 176 320zM320 256C320 291.3 291.3 320 256 320C244.5 320 233.7 317 224.3 311.6C223.3 322.5 224.2 333.7 227.2 344.8C240.9 396 293.6 426.4 344.8 412.7C396 399 426.4 346.3 412.7 295.1C400.5 249.4 357.2 220.3 311.6 224.3C316.9 233.6 320 244.4 320 256z" />
                        </svg>
                        View
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      )}
    </main>
  </>
  );
}

// Export the ProductsPage component
export default ProductsPage;