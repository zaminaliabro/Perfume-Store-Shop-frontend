import { useEffect, useState } from "react";
import "./profile.css";

function Profile() {
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);

  /* LOAD USER + ORDERS */
  useEffect(() => {
    const u = JSON.parse(localStorage.getItem("loggedUser"));

    if (u) {
      setUser(u);
      loadOrders(u._id);
    }
  }, []);

  /* LOAD ORDERS */
  const loadOrders = async (userId) => {
    try {
      const res = await fetch(`http://localhost:2000/api/my-orders/${userId}`);

      const data = await res.json();
      setOrders(data);
    } catch (err) {
      console.log("Order error:", err);
    }
  };

  if (!user) return <h2>Loading...</h2>;

  return (
    <div className="profile-container">
      {/* HEADER */}
      <div className="profile-header">
        <div className="profile-left">
          {/* ✅ SAFE AVATAR */}
          <div className="profile-avatar">
            {user?.email?.[0]?.toUpperCase() ||
              user?.name?.[0]?.toUpperCase() ||
              "U"}
          </div>

          <div>
            <h2>{user.name || "User Name"}</h2>
            <p>{user.email || "No Email"}</p>
            <span className="role">Customer</span>
          </div>
        </div>
      </div>

      {/* INFO GRID */}
      <div className="profile-grid">
        <div className="card">
          <h3>About</h3>
          <p>
            Passionate perfume lover. Enjoys luxury fragrances and premium
            collections.
          </p>
        </div>

        <div className="card">
          <h3>Details</h3>
          <p>
            <b>Email:</b> {user.email || "N/A"}
          </p>
          <p>
            <b>User ID:</b> {user._id}
          </p>
        </div>

        <div className="card">
          <h3>Preferences</h3>
          <p>✔ Luxury Perfumes</p>
          <p>✔ Fresh Fragrance</p>
          <p>✔ Long Lasting</p>
        </div>

        <div className="card">
          <h3>Activity</h3>
          <p>Orders: {orders.length}</p>
          <p>Reviews: 5+</p>
        </div>
      </div>

      {/* 🔥 ORDERS SECTION */}
      <div className="orders-section">
        <h2>Your Orders</h2>

        {orders.length === 0 ? (
          <p>No orders yet</p>
        ) : (
        orders.map((order, i) => (
  <div className="order-card" key={i}>
    <img src={order.productId?.image} alt="" />

    <div>
      <p>{order.productId?.name}</p>
      <span>${order.productId?.price}</span>
    </div>
  </div>
))
        )}
      </div>
    </div>
  );
}

export default Profile;
