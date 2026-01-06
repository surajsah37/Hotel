import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const token = localStorage.getItem("userToken");
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("userToken");
    navigate("/login");
  };

  return (
    <nav className="bg-slate-900 text-white px-6 py-4 flex items-center">
      <Link to="/" className="text-xl font-bold">
        StayEase
      </Link>

      <div className="ml-auto flex gap-6 items-center">
        {!token ? (
          <>
            <Link to="/login" className="hover:text-blue-400">
              Login
            </Link>
            <Link to="/register" className="hover:text-blue-400">
              Register
            </Link>
          </>
        ) : (
          <>
            <Link to="/my-bookings" className="hover:text-blue-400">
              My Bookings
            </Link>
            <button
              onClick={logout}
              className="bg-red-500 px-4 py-1 rounded hover:bg-red-600"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
