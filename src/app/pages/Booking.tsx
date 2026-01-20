import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Booking = () => {
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem("isLoggedIn")) {
      navigate("/login");
    }
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Booking Page 🎟️</h1>
      <p className="mt-2">You can book tickets only after login.</p>

      <button className="mt-4 bg-green-500 text-white px-4 py-2 rounded">
        Book Now
      </button>
    </div>
  );
};

export default Booking;
