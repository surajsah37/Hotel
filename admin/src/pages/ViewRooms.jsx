import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";

const ViewRooms = () => {
  const [hotels, setHotels] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [hotelId, setHotelId] = useState("");

  useEffect(() => {
    const fetchHotels = async () => {
      const { data } = await API.get("/hotels");
      setHotels(data.hotels);
    };
    fetchHotels();
  }, []);

  const fetchRooms = async (id) => {
    const { data } = await API.get(`/rooms/${id}`);
    setRooms(data.rooms);
  };

  const deleteRoom = async (id) => {
    if (!window.confirm("Delete this room?")) return;
    await API.delete(`/rooms/${id}`);
    fetchRooms(hotelId);
  };

  return (
    <>
      <Navbar />
      <div style={{ padding: 20 }}>
        <h2>View Rooms</h2>

        <select
          onChange={(e) => {
            setHotelId(e.target.value);
            fetchRooms(e.target.value);
          }}
        >
          <option value="">Select Hotel</option>
          {hotels.map((hotel) => (
            <option key={hotel._id} value={hotel._id}>
              {hotel.name}
            </option>
          ))}
        </select>

        {rooms.map((room) => (
          <div
            key={room._id}
            style={{ border: "1px solid #ccc", padding: 10, marginTop: 10 }}
          >
            <p><b>Type:</b> {room.roomType}</p>
            <p><b>Price:</b> {room.price}</p>
            <p><b>Capacity:</b> {room.capacity}</p>

            <button onClick={() => deleteRoom(room._id)}>Delete</button>
          </div>
        ))}
      </div>
    </>
  );
};

export default ViewRooms;
