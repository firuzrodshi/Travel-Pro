import React, { use, useContext } from "react";
import { Link, useParams } from "react-router-dom";
import { APIProvider } from "../Components/ContextAPI";

const TourDetails = () => {
    const { id } = useParams();
    const { AllTour,AllHotels } = useContext(APIProvider);
    const tour = AllTour.find(tour => tour.id === parseInt(id));
    const hotels = AllHotels.filter(hotel => hotel.location === tour.name);
    console.log(hotels);

    return (
        <div className="min-h-screen py-[100px]">
            <div className="p-6 md:p-12 max-w-5xl mx-auto bg-white shadow-lg rounded-lg my-6">
                {/* Header Image */}
                <img
                    src={tour.image}
                    alt={tour.name}
                    className="w-full h-[500px] object-cover rounded-lg mb-6"
                />

                {/* Title and Info */}
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                    <h1 className="text-3xl font-bold text-red-700">{tour.name}, {tour.country}</h1>
                    <div className="text-sm text-gray-600 mt-2 md:mt-0">
                        <span className="mr-4">Type: <strong>{tour.type}</strong></span>
                        <span>Rating: <strong>{tour.rating}⭐</strong></span>
                    </div>
                </div>

                {/* Description */}
                <p className="text-gray-700 mb-6">{tour.description}</p>

                {/* Things to Do */}
                <div>
                    <h2 className="text-2xl font-semibold text-red-600 mb-3">Top Things to Do:</h2>
                    <ul className="list-disc pl-5 text-gray-800 space-y-2">
                        {tour.thingsToDo.map((activity, index) => (
                            <li key={index}>{activity}</li>
                        ))}
                    </ul>
                </div>
            </div>
            <h1 className="text-3xl font-bold text-red-700 text-center">Hotels Nearby</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6 w-11/12 mx-auto">
                {
                    hotels.map(hotel => <div key={hotel.id} className="bg-white shadow-lg rounded-lg p-4">
                        <img src={hotel.image} alt={hotel.name} className="w-full h-48 object-cover rounded-lg mb-4" />
                        <h2 className="text-lg font-semibold">{hotel.name}</h2>
                        <p className="text-gray-700">{hotel.description}</p>
                         <Link to={`/hotel/${hotel.id}`} className="btn bg-red-500 text-white">View Details</Link>
                    </div>)
                }
            </div>
        </div>

    );
};

export default TourDetails;
