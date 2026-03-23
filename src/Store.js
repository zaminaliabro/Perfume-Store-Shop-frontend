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
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [showCart, setShowCart] = useState(false);
  const [image, setImage] = useState(
    "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
  );
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const totalPrice = cart.reduce((total, item) => total + item.price, 0);
  const [form, setForm] = useState({
    name: "",
    address: "",
    phone: "",
  });
  const blogs = [
    {
      id: 1,
      image:
        "https://www.shutterstock.com/image-photo/highquality-photorealistic-image-luxury-perfume-260nw-2645535257.jpg",
      title: "Images may be subject to copyright",
    },
    {
      id: 2,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTucxbcD-uRTgrMK7ze1Mvgou3iohUVlE5spA&s",
      title: "Transparent Bottle Of Perfume On A Bl",
    },
    {
      id: 3,
      image:
        "https://t4.ftcdn.net/jpg/08/45/58/95/360_F_845589510_QmbsMXwCXhQG2jrEHLrhIzQqdo1EeFe3.jpg",
      title: "Get this image on",
    },
  ];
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
  const navigate = useNavigate();

  const loadProducts = async () => {
    const res = await axios.get("http://localhost:2000/api/products");
    setProducts(res.data);
  };

  const addToCart = (product) => {
    setCart([...cart, product]);
    alert("Added to cart");
  };

  const checkout = async () => {
    if (!form.name || !form.address || !form.phone) {
      alert("Please fill all fields");
      return;
    }

    const userData = JSON.parse(localStorage.getItem("loggedUser"));

    for (let item of cart) {
      await axios.post(`http://localhost:2000/api/order/${item._id}`, {
        customer: form,
        userId: userData._id, // 🔥 IMPORTANT
      });
    }

    alert("Order placed successfully");

    setCart([]);
    setForm({ name: "", address: "", phone: "" });
  };
  //   const logout = () => {
  //     localStorage.removeItem("loggedUser");
  //     setUser(null);
  //     navigate("/login");
  //   };

  useEffect(() => {
    loadProducts();

    const u = JSON.parse(localStorage.getItem("loggedUser"));
    if (u) {
      setUser(u);
    }
  }, []);

  return (
    <div>
      {/* Navbar */}

      {/* Top bar */}

      <div className="top-bar">Free Shipping on orders of $59+</div>

      {/* Main Navbar */}

      <div className="navbar">
        {/* Logo */}
        <div className="logo">Scent Haven</div>
        {/* Center menu */}
        <div className="nav-links">
          <span>Perfumes</span>
          <span>Collections</span>
          <span>Luxury</span>
          <span>Sale</span>
        </div>
        {/* Right side */}
        <div className="nav-right">
          {/* Search */}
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
                  <p
                    onClick={() => {
                      localStorage.removeItem("loggedUser");
                      setUser(null);
                      navigate("/login");
                    }}
                  >
                    Logout
                  </p>
                </div>
              )}
              {showCart && (
                <div className="cart-sidebar">
                  {/* Header */}
                  <div className="cart-header">
                    <h3>Your Cart ({cart.length})</h3>
                    <span onClick={() => setShowCart(false)}>❌</span>
                  </div>

                  {/* Items */}
                  {cart.length === 0 ? (
                    <p className="empty">Cart is empty</p>
                  ) : (
                    cart.map((item, i) => (
                      <div className="cart-item" key={i}>
                        <img src={item.image} alt="" />
                        <div>
                          <p>{item.name}</p>
                          <span>${item.price}</span>
                        </div>
                      </div>
                    ))
                  )}

                  {/* Total */}
                  {cart.length > 0 && <h4>Total: ${totalPrice}</h4>}

                  {/* Form */}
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
          )}

          {/* Cart Click */}
          <div className="cart" onClick={() => setShowCart(true)}>
            🛒 {cart.length}
          </div>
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

      {/* Products */}
      <h1>Products</h1>
      <div className="products">
        {products.map((p) => (
          <div className="product-card" key={p._id}>
            <img className="product-image" src={p.image} alt={p.name} />

            <h3 className="product-title">{p.name}</h3>

            <p className="product-price">${p.price}</p>

            <button className="product-btn" onClick={() => addToCart(p)}>
              ADD TO CART
            </button>
          </div>
        ))}
      </div>
      {/* Checkout */}
      {/* Popular Collections */}

      <div className="collections">
        <h2 className="collections-title">Popular Collections</h2>

        <div className="collections-grid">
          <div className="collection-card">
            <img
              src="https://irfe.com/wp-content/uploads/2025/06/photo-of-a-variety-Different-luxury-perfumes-for-ads-display-in-the-style-of-professioanal-fashion-magazine.jpg"
              alt="pic"
            />
            <div className="collection-label">SUCCULENTS →</div>
          </div>

          <div className="collection-card">
            <img
              src="https://cdn.mos.cms.futurecdn.net/VzUqgr8pfbNcfXrpzeVBPE-1920-80.jpg"
              alt="New Arrivals"
            />
            <div className="collection-label">HOUSE PLANTS →</div>
          </div>

          <div className="collection-card">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFkhbd6rKGv6OOwX8kplIyd6E-YhvGgb-Nrw&s"
              alt="New Arrivals"
            />
            <div className="collection-label">WEIRDOS →</div>
          </div>

          <div className="collection-card">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDsf4RzXoJTcvskEk6-5ws4JO71CJpCzI2bw&s"
              alt="New Arrivals"
            />
            <div className="collection-label">NEW ARRIVALS →</div>
          </div>
        </div>
      </div>

      <section className="plant-section">
        <div className="card">
          <img
            src="https://khayest.pk/cdn/shop/collections/Perfumes_in_Pakistan.webp?v=1759432203"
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
            src="https://irfe.com/wp-content/uploads/2025/06/photo-of-a-variety-Different-luxury-perfumes-for-ads-display-in-the-style-of-professioanal-fashion-magazine.jpg"
            alt="perfume"
          />

          <div className="overlay">
            <p className="small">FRAGRANCE EXPERT</p>
            <h2>Perfume Guide 101</h2>
            <p>Learn to choose and use premium perfumes.</p>
          </div>
        </div>
      </section>
      <section className="hero">
        <img className="hero-img" src={image} alt="plants" />

        <div className="hero-text">
          <h1
            className="filled"
            onMouseEnter={() =>
              setImage(
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGbiAPtKGNSr8R9HU4YwS1lNh6xC_J1QshNw&s",
              )
            }
          >
            PET FRIENDLY
          </h1>

          <h1
            className="outline"
            onMouseEnter={() =>
              setImage(
                "https://thumbs.dreamstime.com/b/blue-perfume-bottle-splashing-water-flowers-blue-background-blue-perfume-bottle-splashing-water-flowers-378748886.jpg",
              )
            }
          >
            LOW LIGHT
          </h1>

          <h1
            className="outline"
            onMouseEnter={() =>
              setImage(
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWthgNW7cvvopPkp23Hkubl7jtBWKK2luVGA&s",
              )
            }
          >
            EASY CARE HOUSEPLANTS
          </h1>

          <h1
            className="outline"
            onMouseEnter={() =>
              setImage(
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAQ-YKIUeXvldb0or9Rxz1w9Zm7jJ8gqSphA&s",
              )
            }
          >
            AIR PURIFYING
          </h1>
        </div>
      </section>
      {/* Blog Section */}
      <section className="blog-section">
        <div className="blog-header">
          <div>
            <h2>The Bare Root</h2>
            <p>An informative blog from Leaf & Clay</p>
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
          {/* Left Logo */}
          <div className="footer-left">
            <h2 className="logo">Scent Haven</h2>

            <div className="socials">
              <span>🌐</span>
              <span>📘</span>
              <span>📸</span>
            </div>
          </div>

          {/* Right Newsletter */}
          <div className="footer-right">
            <h2>Stay Connected</h2>
            <p>Join our newsletter for exclusive perfume deals & updates!</p>

            <div className="newsletter">
              <input type="email" placeholder="Enter your email" />
              <button>→</button>
            </div>
          </div>
        </div>

        {/* Bottom Links */}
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
          <button onClick={checkout}>Checkout ({cart.length})</button>
        </div>
      )}
    </div>
  );
}

export default Store;
