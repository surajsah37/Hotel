import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import API from "../api/axios";
import HotelCard from "../components/HotelCard";

const Hotels = () => {
  const [hotels, setHotels] = useState([]);

  useEffect(() => {
    const fetchHotels = async () => {
      const { data } = await API.get("/hotels");
      setHotels(data.hotels);
    };
    fetchHotels();
  }, []);

  return (
    <>
      <Navbar />
      <div style={{ padding: 20 }}>
        <h1 className="text-green-500 flex, items-center, justify-center">Available Hotels</h1>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
          {hotels.map((hotel) => (
            <HotelCard key={hotel._id} hotel={hotel} />
          ))}
        </div>
      </div>
    </>
  );
};

export default Hotels;
