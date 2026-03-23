import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./App.css";

const API = "http://localhost:2000/api";

function App() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [page, setPage] = useState("products");

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");

  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  /* ---------------- LOAD PRODUCTS ---------------- */

  const loadProducts = async () => {
    try {
      const res = await axios.get(`${API}/products`);
      setProducts(res.data || []);
    } catch (err) {
      console.error("Load error", err);
      alert("Server error loading products");
    }
  };

  /* ---------------- LOGOUT ---------------- */

  const logout = () => {
    localStorage.removeItem("token");
    alert("Logged out successfully");
    navigate("/");
  };

  /* ---------------- SAVE PRODUCT ---------------- */

  const saveProduct = async () => {
    if (!name || !price || !description || !image) {
      alert("Please fill all fields");
      return;
    }

    try {
      if (editId) {
        await axios.put(`${API}/product/${editId}`, {
          name,
          price,
          description,
          image,
        });
        setEditId(null);
      } else {
        await axios.post(`${API}/product`, {
          name,
          price,
          description,
          image,
        });
      }

      setName("");
      setPrice("");
      setDescription("");
      setImage("");

      loadProducts();
    } catch (err) {
      console.error("Save error", err);
      alert("Error saving product");
    }
  };

  /* ---------------- DELETE ---------------- */

  const deleteProduct = async (id) => {
    try {
      await axios.delete(`${API}/product/${id}`);
      loadProducts();
    } catch (err) {
      console.error("Delete error", err);
      alert("Delete failed");
    }
  };

  /* ---------------- EDIT ---------------- */

  const editProduct = (product) => {
    setName(product.name || "");
    setPrice(product.price || "");
    setDescription(product.description || "");
    setImage(product.image || "");
    setEditId(product._id);
  };

  /* ---------------- ORDER ---------------- */

  const orderProduct = async (product) => {
    try {
      await axios.post(`${API}/order/${product._id}`);
      alert("Order placed");
      loadProducts();
    } catch (err) {
      console.error("Order error", err);
      alert("Order failed");
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const filteredProducts = products.filter((p) =>
    (p.name || "").toLowerCase().includes(search.toLowerCase()),
  );

  const totalOrders = products.reduce((t, p) => t + (p.orders || 0), 0);

  return (
    <div className="dashboard">
      {/* ---------------- SIDEBAR ---------------- */}

      <div className="sidebar">
        <h2>Admin Panel</h2>

        <ul>
          <li onClick={() => setPage("products")}>Products</li>
          <li onClick={() => setPage("orders")}>Orders</li>
        </ul>

        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>

      {/* ---------------- MAIN ---------------- */}

      <div className="main">
        <h1>Product Manager</h1>

        {/* -------- STATS -------- */}

        <div className="cards">
          <div className="card card1">Products: {products.length}</div>

          <div className="card card2">Orders: {totalOrders}</div>
        </div>

        {/* ---------------- PRODUCTS PAGE ---------------- */}

        {page === "products" && (
          <>
            <div className="form">
              <input
                value={name}
                placeholder="Product Name"
                onChange={(e) => setName(e.target.value)}
              />

              <input
                value={image}
                placeholder="Image URL"
                onChange={(e) => setImage(e.target.value)}
              />

              <input
                value={price}
                placeholder="Price"
                onChange={(e) => setPrice(e.target.value)}
              />

              <textarea
                value={description}
                placeholder="Description"
                onChange={(e) => setDescription(e.target.value)}
              />

              <button onClick={saveProduct}>
                {editId ? "Update Product" : "Add Product"}
              </button>

              <input
                placeholder="Search product..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {/* -------- PRODUCTS GRID -------- */}

            <div className="products">
              {filteredProducts.map((p) => (
                <div className="product" key={p._id}>
                  <img
                    src={p.image || "https://via.placeholder.com/300"}
                    alt={p.name}
                  />

                  <h3>{p.name}</h3>

                  <p className="desc">{p.description}</p>

                  <p className="price">${p.price}</p>

                  <p className="orders">Orders: {p.orders || 0}</p>

                  <div className="btn-group">
                    <button
                      className="order-btn"
                      onClick={() => orderProduct(p)}
                    >
                      Order
                    </button>

                    <button className="edit-btn" onClick={() => editProduct(p)}>
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteProduct(p._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ---------------- ORDERS PAGE ---------------- */}

        {page === "orders" && (
          <div className="products">
            {products.filter((p) => p.orders > 0).length === 0 ? (
              <p>No Orders Yet</p>
            ) : (
              products
                .filter((p) => p.orders > 0)
                .map((p) => (
                  <div className="product" key={p._id}>
                    <img
                      src={p.image || "https://via.placeholder.com/150"}
                      alt={p.name}
                    />

                    <h3>{p.name}</h3>

                    <p>Total Orders: {p.orders}</p>

                    <p className="price">${p.price}</p>
                  </div>
                ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
