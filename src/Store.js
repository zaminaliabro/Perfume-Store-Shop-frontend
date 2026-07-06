import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./store.css";

function Store() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState("");
  const [showCart, setShowCart] = useState(false);
  const [image, setImage] = useState(
    "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
  );
  const [form, setForm] = useState({
    name: "",
    address: "",
    phone: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  const blogs = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1541643600914-78b084683601",
      title: "The Art of Layering Fragrances",
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1587017539504-67cfbddac569",
      title: "How to Make Your Perfume Last Longer",
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f",
      title: "Choosing a Signature Scent",
    },
  ];

  // FIX: search box now actually filters the product list
  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()),
  );

  const reviews = [
    {
      id: 1,
      name: "Ali Khan",
      text: "Amazing fragrance! Long lasting and premium quality. Totally worth it.",
    },
    {
      id: 2,
      name: "Sara Ahmed",
      text: "I love the variety. Fast delivery and beautiful packaging.",
    },
    {
      id: 3,
      name: "Usman Raza",
      text: "Best perfume store online. Highly recommended!",
    },
    {
      id: 4,
      name: "Hina Malik",
      text: "Smells luxurious. Got so many compliments!",
    },
  ];

  const loadProducts = async () => {
    try {
      const res = await axios.get("http://localhost:2000/api/products");
      setProducts(res.data);
    } catch (err) {
      console.error("Failed to load products:", err);
    }
  };

  const addToCart = (product) => {
    setCart([...cart, product]);
    alert("Added to cart");
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  // FIX: guard against guest checkout crashing on null userData,
  // and guard against an empty cart.
  const checkout = async () => {
    if (cart.length === 0) {
      alert("Your cart is empty");
      return;
    }

    if (!form.name || !form.address || !form.phone) {
      alert("Please fill all fields");
      return;
    }

    let userData = null;
    try {
      userData = JSON.parse(localStorage.getItem("loggedUser"));
    } catch (err) {
      userData = null;
    }

    if (!userData || !userData._id) {
      alert("Please log in to place an order");
      navigate("/login");
      return;
    }

    try {
      for (let item of cart) {
        await axios.post(`http://localhost:2000/api/order/${item._id}`, {
          customer: form,
          userId: userData._id,
        });
      }

      alert("Order placed successfully");
      setCart([]);
      setForm({ name: "", address: "", phone: "" });
      setShowCart(false);
    } catch (err) {
      console.error("Checkout failed:", err);
      alert("Something went wrong while placing your order. Please try again.");
    }
  };

  const logout = () => {
    localStorage.removeItem("loggedUser");
    setUser(null);
    setMenu(false);
    navigate("/login");
  };

  useEffect(() => {
    loadProducts();

    try {
      const u = JSON.parse(localStorage.getItem("loggedUser"));
      if (u) setUser(u);
    } catch (err) {
      console.error("Failed to parse loggedUser:", err);
    }
  }, []);

  return (
    <div>
      {/* Top bar */}
      <div className="top-bar">Free Shipping on orders of $59+</div>

      {/* Main Navbar */}
      <div className="navbar">
        <div className="logo">Scent Haven</div>

        <div className="nav-links">
          <span>Perfumes</span>
          <span>Collections</span>
          <span>Luxury</span>
          <span>Sale</span>
        </div>

        <div className="nav-right">
          <input
            className="search"
            placeholder="Search perfumes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {!user ? (
            <button className="login-btn" onClick={() => navigate("/login")}>
              Login
            </button>
          ) : (
            <div className="avatar-box">
              <div className="avatar" onClick={() => setMenu(!menu)}>
                {user && user.email ? user.email.charAt(0).toUpperCase() : "U"}
              </div>

              {menu && (
                <div className="dropdown">
                  <p onClick={() => navigate("/profile")}>Profile</p>
                  <p onClick={logout}>Logout</p>
                </div>
              )}
            </div>
          )}

          {/* FIX: cart sidebar moved out of the "user" branch so guests can see it too */}
          <div className="cart" onClick={() => setShowCart(true)}>
            🛒 {cart.length}
          </div>

          {showCart && (
            <div className="cart-sidebar">
              <div className="cart-header">
                <h3>Your Cart ({cart.length})</h3>
                <span onClick={() => setShowCart(false)}>❌</span>
              </div>

              {cart.length === 0 ? (
                <p className="empty">Cart is empty</p>
              ) : (
                cart.map((item, i) => (
                  <div className="cart-item" key={i}>
                    <img src={item.image} alt={item.name} />
                    <div>
                      <p>{item.name}</p>
                      <span>${item.price}</span>
                    </div>
                    <span
                      className="remove-item"
                      onClick={() => removeFromCart(i)}
                    >
                      🗑
                    </span>
                  </div>
                ))
              )}

              {cart.length > 0 && <h4>Total: ${totalPrice}</h4>}

              {cart.length > 0 && (
                <div className="checkout-form">
                  <h3>Delivery Details</h3>

                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={form.name}
                    onChange={handleChange}
                  />

                  <input
                    type="text"
                    name="address"
                    placeholder="Address"
                    value={form.address}
                    onChange={handleChange}
                  />

                  <input
                    type="text"
                    name="phone"
                    placeholder="Phone"
                    value={form.phone}
                    onChange={handleChange}
                  />

                  <button className="checkout-btn" onClick={checkout}>
                    Place Order
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Hero Section */}
      <div className="hero">
        <div className="hero-overlay">
          <h1>Scent Haven | Premium Perfume Store</h1>
          <p>Shop the best variety packs for your needs</p>

          <button
            className="hero-btn"
            onClick={() =>
              document
                .querySelector(".products")
                .scrollIntoView({ behavior: "smooth" })
            }
          >
            Shop Now
          </button>
        </div>
      </div>

      {/* Products - FIX: now uses filteredProducts so search actually works */}
      <h1>Products</h1>
      <div className="products">
        {filteredProducts.length === 0 ? (
          <p>No products found.</p>
        ) : (
          filteredProducts.map((p) => (
            <div className="product-card" key={p._id}>
              <img className="product-image" src={p.image} alt={p.name} />
              <h3 className="product-title">{p.name}</h3>
              <p className="product-price">${p.price}</p>
              <button className="product-btn" onClick={() => addToCart(p)}>
                ADD TO CART
              </button>
            </div>
          ))
        )}
      </div>

      {/* Popular Collections */}
      <div className="collections">
        <h2 className="collections-title">Popular Collections</h2>

        <div className="collections-grid">
          <div className="collection-card">
            <img
              src="https://images.unsplash.com/photo-1541643600914-78b084683601"
              alt="Signature Collection"
            />
            <div className="collection-label">SIGNATURE →</div>
          </div>

          <div className="collection-card">
            <img
              src="https://images.unsplash.com/photo-1592945403244-b3fbafd7f539"
              alt="New Arrivals"
            />
            <div className="collection-label">NEW ARRIVALS →</div>
          </div>

          <div className="collection-card">
            <img
              src="https://images.unsplash.com/photo-1523293182086-7651a899d37f"
              alt="Luxury"
            />
            <div className="collection-label">LUXURY →</div>
          </div>

          <div className="collection-card">
            <img
              src="https://images.unsplash.com/photo-1587017539504-67cfbddac569"
              alt="Best Sellers"
            />
            <div className="collection-label">BEST SELLERS →</div>
          </div>
        </div>
      </div>

      <section className="plant-section">
        <div className="card">
          <img
            src="https://images.unsplash.com/photo-1523293182086-7651a899d37f"
            alt="Our Story"
          />
          <div className="overlay">
            <p className="small">HEY, FRIEND!</p>
            <h2>Our Perfume Journey</h2>
            <p>How we craft premium fragrances for you.</p>
          </div>
        </div>

        <div className="card">
          <img
            src="https://images.unsplash.com/photo-1541643600914-78b084683601"
            alt="Perfume Guide"
          />
          <div className="overlay">
            <p className="small">FRAGRANCE EXPERT</p>
            <h2>Perfume Guide 101</h2>
            <p>Learn to choose and use premium perfumes.</p>
          </div>
        </div>
      </section>

      <section className="hero">
        <img className="hero-img" src={image} alt="perfume" />

        <div className="hero-text">
          <h1
            className="filled"
            onMouseEnter={() =>
              setImage(
                "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539",
              )
            }
          >
            FLORAL NOTES
          </h1>

          <h1
            className="outline"
            onMouseEnter={() =>
              setImage(
                "https://images.unsplash.com/photo-1587017539504-67cfbddac569",
              )
            }
          >
            WOODY NOTES
          </h1>

          <h1
            className="outline"
            onMouseEnter={() =>
              setImage(
                "https://images.unsplash.com/photo-1523293182086-7651a899d37f",
              )
            }
          >
            ORIENTAL NOTES
          </h1>

          <h1
            className="outline"
            onMouseEnter={() =>
              setImage(
                "https://images.unsplash.com/photo-1541643600914-78b084683601",
              )
            }
          >
            FRESH NOTES
          </h1>
        </div>
      </section>

      {/* Blog Section */}
      <section className="blog-section">
        <div className="blog-header">
          <div>
            <h2>The Fragrance Journal</h2>
            <p>An informative blog from Scent Haven</p>
          </div>
          <span className="view-all">View all posts</span>
        </div>

        <div className="blog-grid">
          {blogs.map((blog) => (
            <div className="blog-card" key={blog.id}>
              <img src={blog.image} alt={blog.title} />
              <h3>{blog.title}</h3>
              <span className="read-more">Read more</span>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews Section */}
      <section className="reviews-section">
        <div className="review-score">
          <h1>4.8 / 5</h1>
          <div className="stars">★★★★★</div>
          <p>4,100+ Verified Reviews</p>
        </div>

        <div className="reviews-container">
          {reviews.map((r) => (
            <div className="review-card" key={r.id}>
              <div className="stars">★★★★★</div>
              <h4>{r.name}</h4>
              <p>{r.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter + Footer */}
      <section className="footer">
        <div className="footer-content">
          <div className="footer-left">
            <h2 className="logo">Scent Haven</h2>
            <div className="socials">
              <span>🌐</span>
              <span>📘</span>
              <span>📸</span>
            </div>
          </div>

          <div className="footer-right">
            <h2>Stay Connected</h2>
            <p>Join our newsletter for exclusive perfume deals & updates!</p>

            <div className="newsletter">
              <input type="email" placeholder="Enter your email" />
              <button>→</button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            <h4>Help</h4>
            <p>Contact Us</p>
            <p>Returns</p>
            <p>Shipping</p>
          </div>

          <div>
            <h4>Shop</h4>
            <p>All Perfumes</p>
            <p>Luxury</p>
            <p>Collections</p>
          </div>

          <div>
            <h4>Company</h4>
            <p>About Us</p>
            <p>Careers</p>
            <p>Privacy Policy</p>
          </div>
        </div>
      </section>

      {cart.length > 0 && (
        <div className="checkout">
          <button onClick={() => setShowCart(true)}>
            Checkout ({cart.length})
          </button>
        </div>
      )}
    </div>
  );
}

export default Store;
