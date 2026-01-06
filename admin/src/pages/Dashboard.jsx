import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

const Dashboard = () => {
  return (
    <>
      <Navbar />
      <div style={{ padding: 20 }}>
        <h2>Admin Dashboard</h2>

        <div style={{ marginTop: 20 }}>
          <Link to="/add-hotel">
            <button>Add Hotel</button>
          </Link>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
