import React from "react";
import { useNavigate } from "react-router-dom";

const BecomeDonorCard: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="bg-white p-10 rounded-2xl shadow-md border max-w-xl w-full">
        <h1 className="text-3xl font-black mb-4">
          Blood Donation Dashboard
        </h1>

        <p className="text-zinc-600 mb-6">
          You're not registered as a donor yet.  
          Consider becoming a donor to help save lives.
        </p>

        <button
          onClick={() => navigate("/become-donor")}
          className="bg-red-600 text-white px-8 py-3 rounded-lg font-black"
        >
          Become a Donor
        </button>
      </div>
    </div>
  );
};

export default BecomeDonorCard;