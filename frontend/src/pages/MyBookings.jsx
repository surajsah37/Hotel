import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      const { data } = await API.get("/bookings/my");
      setBookings(data.bookings);
    };
    fetchBookings();
  }, []);

  return (
    <>
      <Navbar />
      <div className="max-w-4xl mx-auto p-6">
        <h2 className="text-2xl font-bold mb-4">My Bookings</h2>

        {bookings.map((b) => (
          <div key={b._id} className="border p-4 mb-3 rounded">
            <p><b>Room:</b> {b.room.roomType}</p>
            <p>
              {new Date(b.checkIn).toDateString()} →{" "}
              {new Date(b.checkOut).toDateString()}
            </p>
            <p><b>Payment:</b> {b.paymentMethod}</p>
            <p><b>Status:</b> {b.paymentStatus}</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default MyBookings;
