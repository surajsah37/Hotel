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
        <h2 className="text-3xl font-semibold text-pink-800 mb-6">Available Rooms</h2>

        {/* DATE PICKER */}
        <div className="flex gap-8 mb-8">
          <div>
            <label className="block text-sm text-gray-600 mb-1">Check-in</label>
            <input
              type="date"
              className="border p-2 rounded"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">Check-out</label>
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
            className="border border-gray-200 rounded-xl p-6 shadow-sm mb-6 bg-white"
          >
            <p className="text-lg font-semibold text-gray-800 mb-1">{room.roomType}</p>
           <p className="text-gray-600">
  <span className="font-medium">Price:</span> ₹{room.price} / night
</p>
<p className="text-gray-600">
  <span className="font-medium">Capacity:</span> {room.capacity} Guests
</p>

            <div className="flex gap-4 mt-3">
              {/* CASH PAYMENT */}
             <button
  onClick={() => bookRoom(room._id, "CASH")}
  className="bg-slate-700 hover:bg-slate-800 text-white px-5 py-2 rounded-md text-sm font-medium"
>
  Reserve & Pay at Hotel
</button>

<button
  onClick={() => bookRoom(room._id, "ONLINE")}
  className="bg-blue-700 hover:bg-blue-800 text-white px-5 py-2 rounded-md text-sm font-medium"
>
  Pay Online
</button>





            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Rooms;
