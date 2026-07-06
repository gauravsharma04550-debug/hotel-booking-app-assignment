import HotelCard from "./HotelCard.jsx";

export default function HotelGrid({ hotels, onOpen }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {hotels.map((hotel) => (
        <HotelCard key={hotel.id} hotel={hotel} onOpen={onOpen} />
      ))}
    </div>
  );
}
