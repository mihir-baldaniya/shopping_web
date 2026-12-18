// React Router Components
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

// Main Layout Component
import Home from "./pages/Home";

// Page Components
import ProductsPage from "./pages/ProductsPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import AddProductPage from "./pages/AddProductPage";
import AccountPage from "./pages/AccountPage";

// Main Application Component
function App() {

  // Configure the application routing
  return (
    <BrowserRouter>

      {/* Define all website routes */}
      <Routes>

        {/* Use the Home component as the shared layout for all pages */}
        <Route element={<Home />}>

          {/* Redirect the default URL to the products page */}
          <Route path="/" element={<Navigate to="/products" replace />} />

          {/* Display all available products */}
          <Route path="/products" element={<ProductsPage />} />

          {/* Open the form to insert a new product */}
          <Route path="/products/new" element={<AddProductPage />} />

          {/* Open the update form using the selected product key */}
          <Route
            path="/products/:productKey/edit"
            element={<AddProductPage />}
          />

          {/* Display individual product details using the product key */}
          <Route
            path="/products/:productKey"
            element={<ProductDetailsPage />}
          />

          {/* Display login, registration, or user profile */}
          <Route path="/account" element={<AccountPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

// Export the main application component
export default App;
