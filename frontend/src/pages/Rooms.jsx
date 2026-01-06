import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";
import Navbar from "../components/Navbar";

const Rooms = () => {
  const { hotelId } = useParams();
  const [rooms, setRooms] = useState([]);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  useEffect(() => {
    const fetchRooms = async () => {
      const { data } = await API.get(`/rooms/${hotelId}`);
      setRooms(data.rooms);
    };
    fetchRooms();
  }, [hotelId]);

  const bookRoom = async (roomId, paymentMethod) => {
    if (!checkIn || !checkOut) {
      alert("Please select dates");
      return;
    }

    if (new Date(checkOut) <= new Date(checkIn)) {
      alert("Invalid dates");
      return;
    }

    try {
      await API.post("/bookings", {
        roomId,
        checkIn,
        checkOut,
        paymentMethod
      });

      if (paymentMethod === "ONLINE") {
        alert(" online payment successful 🎉");
      } else {
        alert("Booking confirmed. Pay at hotel 🏨");
      }
    } catch {
      alert("Login required to book");
    }
  };

  return (
    <>
      <Navbar />
      <div className="max-w-5xl mx-auto p-6">
        <h2 className="text-2xl font-bold mb-4">Available Rooms</h2>

        {/* DATE PICKER */}
        <div className="flex gap-6 mb-6">
          <div>
            <label>Check-in</label>
            <input
              type="date"
              className="border p-2 rounded"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
            />
          </div>

          <div>
            <label>Check-out</label>
            <input
              type="date"
              className="border p-2 rounded"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
            />
          </div>
        </div>

        {/* ROOMS */}
        {rooms.map((room) => (
          <div
            key={room._id}
            className="border rounded-lg p-4 shadow mb-4"
          >
            <p className="font-semibold">{room.roomType}</p>
            <p>Price: ₹{room.price}</p>
            <p>Capacity: {room.capacity}</p>

            <div className="flex gap-4 mt-3">
              {/* CASH PAYMENT */}
              <button
                onClick={() => bookRoom(room._id, "CASH")}
                className="bg-green-600 text-white px-4 py-2 rounded"
              >
                Pay at Hotel
              </button>

              {/* FAKE ONLINE PAYMENT */}
              <button
                onClick={() => bookRoom(room._id, "ONLINE")}
                className="bg-purple-600 text-white px-4 py-2 rounded"
              >
                Pay Online (Demo)
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Rooms;
