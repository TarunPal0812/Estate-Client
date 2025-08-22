import React, { useState } from "react";

const AddProduct = () => {
  const [formData, setFormData] = useState({
    title: "",
    location: "",
    price: "",
    images: [null, null, null, null, null, null],
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (index, file) => {
    const newImages = [...formData.images];
    newImages[index] = file;
    setFormData((prev) => ({
      ...prev,
      images: newImages,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted Data:", formData);
    // handle form data here (e.g. send to backend)
  };
  return (
    <div className="w-screen h-screen bg-gray-100 flex justify-center items-center p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white w-full max-w-3xl p-8 rounded-lg shadow-lg overflow-y-auto"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">Add Property</h2>

        <div className="mb-4">
          <label className="block font-semibold mb-1">Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-4 py-2"
            placeholder="Enter title"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block font-semibold mb-1">Location</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-4 py-2"
            placeholder="Enter location"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block font-semibold mb-1">Price</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-4 py-2"
            placeholder="Enter price"
            required
          />
        </div>

        <div className="mb-6">
          <label className="block font-semibold mb-2">Images (6)</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {formData.images.map((img, idx) => (
              <input
                key={idx}
                type="file"
                accept="image/*"
                onChange={(e) => handleImageChange(idx, e.target.files[0])}
                className="w-full border border-gray-300 rounded px-3 py-2"
                required
              />
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded"
        >
          Submit Property
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
