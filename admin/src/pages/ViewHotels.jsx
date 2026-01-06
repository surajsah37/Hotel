import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";

const ViewHotels = () => {
  const [hotels, setHotels] = useState([]);

  const fetchHotels = async () => {
    const { data } = await API.get("/hotels");
    setHotels(data.hotels);
  };

  useEffect(() => {
    fetchHotels();
  }, []);

  const deleteHotel = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this hotel?");
    if (!confirmDelete) return;

    try {
      await API.delete(`/hotels/${id}`);
      alert("Hotel deleted successfully");
      fetchHotels(); // refresh list
    } catch (error) {
      alert("Failed to delete hotel");
    }
  };

  return (
    <>
      <Navbar />
      <div style={{ padding: 20 }}>
        <h2>All Hotels</h2>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
          {hotels.map((hotel) => (
            <div
              key={hotel._id}
              style={{
                border: "1px solid #ccc",
                padding: 10,
                width: 260
              }}
            >
              {hotel.image && (
                <img
                  src={`http://localhost:5000/${hotel.image}`}
                  alt={hotel.name}
                  style={{ width: "100%", height: 150, objectFit: "cover" }}
                />
              )}

              <h3>{hotel.name}</h3>
              <p><b>City:</b> {hotel.city}</p>
              <p><b>Rating:</b> {hotel.rating}</p>

              <button
                onClick={() => deleteHotel(hotel._id)}
                style={{
                  background: "#ef4444",
                  color: "#fff",
                  border: "none",
                  padding: "6px 10px",
                  cursor: "pointer",
                  marginTop: 10
                }}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default ViewHotels;
