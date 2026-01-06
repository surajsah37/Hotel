import { Link } from "react-router-dom";

const HotelCard = ({ hotel }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden w-72">
      {hotel.image && (
        <img
          src={`http://localhost:5000/${hotel.image}`}
          alt={hotel.name}
          className="h-44 w-full object-cover"
        />
      )}

      <div className="p-4">
        <h3 className="text-lg font-semibold">{hotel.name}</h3>
        <p className="text-gray-600">{hotel.city}</p>
        <p className="text-yellow-500 font-medium">⭐ {hotel.rating}</p>

        <Link to={`/rooms/${hotel._id}`}>
          <button className="mt-3 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
            View Rooms
          </button>
        </Link>
      </div>
    </div>
  );
};

export default HotelCard;
