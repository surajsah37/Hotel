import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("adminToken");
    navigate("/");
  };

  return (
    <nav
      style={{
        padding: "12px 20px",
        background: "#1f2937",
        color: "#fff",
        display: "flex",
        alignItems: "center",
        gap: "20px"
      }}
    >
      <Link to="/dashboard" style={linkStyle}>
        Dashboard
      </Link>

      <Link to="/add-hotel" style={linkStyle}>
        Add Hotel
      </Link>

      <Link to="/view-hotels" style={linkStyle}>
        View Hotels
      </Link>
       <Link to="/add-room" style={linkStyle}>
  Add Room
</Link>
<Link to="/view-rooms" style={linkStyle}>
  View Rooms
</Link>

      <button
        onClick={logout}
        style={{
          marginLeft: "auto",
          background: "#ef4444",
          color: "#fff",
          border: "none",
          padding: "8px 14px",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        Logout
      </button>
    </nav>
  );
};

const linkStyle = {
  color: "#fff",
  textDecoration: "none",
  fontWeight: "500"
};

export default Navbar;
