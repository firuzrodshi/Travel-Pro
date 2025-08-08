import React, { useContext } from "react";
import { FaStar, FaMapMarkerAlt, FaBed } from "react-icons/fa";
import { APIProvider } from "../Components/ContextAPI";
import { useParams } from "react-router-dom";

const HotelDetails = () => {
    const { AllHotels } = useContext(APIProvider);
    const { id } = useParams();
    const hotel = AllHotels.find(hotel => hotel.id === parseInt(id));

    return (
        <div className="min-h-screen bg-gray-100 py-[100px]">
            <div className="max-w-5xl mx-auto px-6 py-12">
                <div className="flex flex-col md:flex-row gap-10 bg-white rounded-lg shadow-lg overflow-hidden">

                    {/* Left: Hotel Image */}
                    <div className="md:w-1/2">
                        <img
                            src={hotel.image}
                            alt={hotel.name}
                            className="w-full h-[400px] object-cover"
                        />
                    </div>

                    {/* Right: Hotel Info */}
                    <div className="md:w-1/2 p-6 flex flex-col justify-between">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-800 mb-2">
                                {hotel.name}
                            </h2>
                            <p className="text-gray-600 mb-4">{hotel.description}</p>

                            <div className="flex items-center text-yellow-500 text-sm mb-2">
                                <FaStar className="mr-1" />
                                <span>{hotel.rating} / 5</span>
                            </div>

                            <div className="flex items-center text-gray-600 text-sm mb-2">
                                <FaMapMarkerAlt className="mr-1 text-blue-500" />
                                <span>{hotel.location}</span>
                            </div>

                            <div className="flex items-center text-gray-600 text-sm mb-4">
                                <FaBed className="mr-1 text-green-600" />
                                <span>Room Type: {hotel.roomType}</span>
                            </div>

                            <div className="mt-4">
                                {hotel.roomAvailability ? (
                                    <span className="px-4 py-2 bg-green-500 text-white rounded-full font-medium">
                                        Available
                                    </span>
                                ) : (
                                    <span className="px-4 py-2 bg-red-500 text-white rounded-full font-medium">
                                        Currently Unavailable
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Book Now Button (optional) */}
                        <div className="mt-8">
                            <button
                                disabled={!hotel.roomAvailability}
                                className={`w-full py-3 text-white font-semibold rounded-lg transition duration-300 ${hotel.roomAvailability
                                    ? "bg-blue-600 hover:bg-blue-700"
                                    : "bg-gray-400 cursor-not-allowed"
                                    }`}
                            >
                                {hotel.roomAvailability ? "Book Now" : "Not Available"}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HotelDetails;
