import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";

const AddRoom = () => {
  const [hotels, setHotels] = useState([]);
  const [room, setRoom] = useState({
    hotelId: "",
    roomType: "",
    price: "",
    capacity: ""
  });

  useEffect(() => {
    const fetchHotels = async () => {
      const { data } = await API.get("/hotels");
      setHotels(data.hotels);
    };
    fetchHotels();
  }, []);

  const handleChange = (e) => {
    setRoom({ ...room, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/rooms", room);
      alert("Room added successfully");
      setRoom({
        hotelId: "",
        roomType: "",
        price: "",
        capacity: ""
      });
    } catch {
      alert("Failed to add room");
    }
  };

  return (
    <>
      <Navbar />
      <div style={{ padding: 20 }}>
        <h2>Add Room</h2>

        <form onSubmit={handleSubmit}>
          <select name="hotelId" onChange={handleChange} required>
            <option value="">Select Hotel</option>
            {hotels.map((hotel) => (
              <option key={hotel._id} value={hotel._id}>
                {hotel.name}
              </option>
            ))}
          </select>

          <input
            name="roomType"
            placeholder="Room Type (Deluxe)"
            onChange={handleChange}
          />

          <input
            name="price"
            placeholder="Price"
            onChange={handleChange}
          />

          <input
            name="capacity"
            placeholder="Capacity"
            onChange={handleChange}
          />

          <button type="submit">Add Room</button>
        </form>
      </div>
    </>
  );
};

export default AddRoom;
