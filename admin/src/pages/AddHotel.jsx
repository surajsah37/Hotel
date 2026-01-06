import { useState } from "react";
import API from "../api/axios";

const AddHotel = () => {
  const [hotel, setHotel] = useState({
    name: "",
    city: "",
    address: "",
    description: "",
    rating: ""
  });

  const [image, setImage] = useState(null);

  const handleChange = (e) => {
    setHotel({ ...hotel, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("name", hotel.name);
      formData.append("city", hotel.city);
      formData.append("address", hotel.address);
      formData.append("description", hotel.description);
      formData.append("rating", hotel.rating);
      formData.append("image", image); // ✅ IMAGE

      await API.post("/hotels", formData);

      alert("Hotel added successfully");

      setHotel({
        name: "",
        city: "",
        address: "",
        description: "",
        rating: ""
      });
      setImage(null);
    } catch (error) {
      alert("Failed to add hotel");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Add Hotel</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Hotel Name"
          onChange={handleChange}
        />

        <input
          name="city"
          placeholder="City"
          onChange={handleChange}
        />

        <input
          name="address"
          placeholder="Address"
          onChange={handleChange}
        />

        <input
          name="description"
          placeholder="Description"
          onChange={handleChange}
        />

        <input
          name="rating"
          placeholder="Rating"
          onChange={handleChange}
        />

        {/* ✅ IMAGE INPUT */}
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
        />

        <button type="submit">Add Hotel</button>
      </form>
    </div>
  );
};

export default AddHotel;
