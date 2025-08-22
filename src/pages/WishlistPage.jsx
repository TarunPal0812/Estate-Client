import React, { useState } from "react";
import { Heart } from "lucide-react";

const dummyWishlist = [
  {
    id: 1,
    title: "Luxury Villa in Goa",
    location: "Goa, India",
    price: "₹2.5 Cr",
    images: [
      "https://source.unsplash.com/800x600/?villa",
      "https://source.unsplash.com/800x600/?house",
    ],
  },
  {
    id: 2,
    title: "Sea View Apartment",
    location: "Mumbai, India",
    price: "₹1.2 Cr",
    images: [
      "https://source.unsplash.com/800x600/?apartment",
      "https://source.unsplash.com/800x600/?sea",
    ],
  },
];

const WishlistPage = () => {
  const [wishlist, setWishlist] = useState(dummyWishlist);

  const removeFromWishlist = (id) => {
    setWishlist((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">My Wishlist</h1>

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {wishlist.length > 0 ? (
          wishlist.map((property) => (
            <div
              key={property.id}
              className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition duration-300"
            >
              <div className="relative w-full h-60 overflow-hidden">
                <img
                  src={property.images[0]}
                  alt="Property"
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => removeFromWishlist(property.id)}
                  className="absolute top-3 right-3 bg-white p-1 rounded-full shadow-md hover:bg-red-100"
                >
                  <Heart className="text-red-500 fill-red-500" />
                </button>
              </div>

              <div className="p-4">
                <h2 className="text-xl font-semibold mb-1">{property.title}</h2>
                <p className="text-gray-600">{property.location}</p>
                <p className="text-gray-800 font-medium mt-2">
                  {property.price}
                </p>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500">
            Your wishlist is empty.
          </p>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;
