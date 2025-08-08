import React from "react";

const reviews = [
  {
    name: "Emily Johnson",
    image: "https://images.unsplash.com/photo-1543207564-1271b510019d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZW1pbHl8ZW58MHx8MHx8fDA%3D",
    rating: 5,
    comment: "Travel Pro helped me plan my dream vacation! The site is easy to use and packed with helpful info.",
    location: "California, USA",
  },
  {
    name: "Ravi Mehta",
    image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=500&q=80",
    rating: 4,
    comment: "I found amazing hidden gems through Travel Pro. A must-have for any traveler!",
    location: "Mumbai, India",
  },
  {
    name: "Isabella Martinez",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&q=80",
    rating: 5,
    comment: "Excellent experience! Beautiful destinations and great travel tips.",
    location: "Barcelona, Spain",
  },
];

const ReviewSection = () => {
  return (
    <section className="py-16 bg-[#0000008e] my-[100px]">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold text-white mb-10">What Travelers Are Saying</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md p-6 text-left hover:shadow-lg transition"
            >
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={review.image}
                  alt={review.name}
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-lg font-semibold">{review.name}</h3>
                  <p className="text-sm text-gray-500">{review.location}</p>
                </div>
              </div>

              <p className="text-gray-700 italic mb-4">"{review.comment}"</p>

              <div className="text-yellow-400">
                {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewSection;
