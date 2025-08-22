import { use, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { projectsData } from "../assets/assets";
import axios from "axios";

const Details = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [editMode, setEditMode] = useState(false);
  const [editData, setEditData] = useState({});
  const [previewImages, setPreviewImages] = useState([]);

  const [userData, setuserData] = useState(
    localStorage.getItem("user")
      ? JSON.parse(localStorage.getItem("user"))
      : ""
  );
  const navigate = useNavigate();

  // Simulated login state
  let isLogin = false;
  userData ? (isLogin = true) : (isLogin = false);
  // Simulated admin state
  const isAdmin = userData && userData.role === "admin";

  const addToWishlist = async () => {
    navigate("/wishlist");
  };

  const getSingleProperty = async () => {
    const { data } = await axios.get(
      `https://estate-server-hx7d.onrender.com/api/v1/property/getSingleProperty/${id}`,
      {
        headers: {
          authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      }
    );
    console.log(data);

    if (data.success) {
      setProduct(data.data);
      setEditData(data.data);
      setPreviewImages(data.data.image.map(() => null));
      setCurrentIndex(0);
    } else {
      console.error("Failed to fetch property details");
    }
  };

  useEffect(() => {
    getSingleProperty();
  }, [id]);

  // useEffect(() => {
  //   const found = projectsData.find((item) => item._id === _id);
  //   if (found) {
  //     setProduct(found);
  //     setEditData({ ...found });
  //     setPreviewImages(found.image.map(() => null));
  //     setCurrentIndex(0);
  //   } else {
  //     setProduct(null);
  //   }
  // }, [_id]);

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageFileChange = (e, index) => {
    const file = e.target.files[0];
    if (!file) return;

    const newImages = [...editData.image];
    newImages[index] = file;

    const newPreviews = [...previewImages];
    newPreviews[index] = URL.createObjectURL(file);

    setEditData((prev) => ({ ...prev, image: newImages }));
    setPreviewImages(newPreviews);
  };

  const handleSave = () => {
    console.log("Saving updated data:", editData);
    setProduct(editData);
    setEditMode(false);
  };

  const handleDelete = () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this property?"
    );
    if (confirmDelete) {
      console.log("Deleted property:", product._id);
      // Redirect or update state logic here
    }
  };

  const prevImage = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? editData.image.length - 1 : prev - 1
    );
  };

  const nextImage = () => {
    setCurrentIndex((prev) =>
      prev === editData.image.length - 1 ? 0 : prev + 1
    );
  };

  if (!product) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-gray-500 text-lg">Project not found or loading...</p>
      </div>
    );
  }

  const images = editData.image;

  

  return isLogin ? (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Image Carousel */}
        <div className="flex flex-col w-full md:w-1/2">
          <div className="relative rounded-xl overflow-hidden shadow-lg">
            <img
              src={
                previewImages[currentIndex]
                  ? previewImages[currentIndex]
                  : typeof images[currentIndex] === "string"
                  ? `${images[currentIndex]}`
                  : URL.createObjectURL(images[currentIndex])
              }
              alt={`Product Image ${currentIndex + 1}`}
              className="w-full h-[500px] object-cover"
            />
            {/* Arrows */}
            <button
              onClick={prevImage}
              className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-black bg-opacity-40 text-white p-2 rounded-full hover:bg-opacity-70 transition"
            >
              &#10094;
            </button>
            <button
              onClick={nextImage}
              className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-black bg-opacity-40 text-white p-2 rounded-full hover:bg-opacity-70 transition"
            >
              &#10095;
            </button>
          </div>

          {/* Thumbnails */}
          <div className="flex gap-3 mt-4 overflow-x-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200">
            {images.map((img, idx) => (
              <div
                key={idx}
                className={`relative cursor-pointer border-2 rounded-lg overflow-hidden flex-shrink-0 w-20 h-20 ${
                  currentIndex === idx
                    ? "border-indigo-600"
                    : "border-transparent"
                }`}
              >
                <img
                  src={
                    previewImages[idx]
                      ? previewImages[idx]
                      : typeof img === "string"
                      ? `${img}`
                      : URL.createObjectURL(img)
                  }
                  onClick={() => setCurrentIndex(idx)}
                  className="w-full h-full object-cover"
                  alt={`Thumbnail ${idx + 1}`}
                />
                {editMode && isAdmin && (
                  <input
                    type="file"
                    accept="image/*"
                    className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer"
                    onChange={(e) => handleImageFileChange(e, idx)}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex-1 flex flex-col justify-center space-y-6 px-4 md:px-0">
          {editMode ? (
            <>
              <input
                name="title"
                value={editData.title}
                onChange={handleEditChange}
                className="text-3xl font-bold text-gray-900 border border-gray-300 rounded px-3 py-2"
              />
              <input
                name="price"
                type="text"
                value={editData.price}
                onChange={handleEditChange}
                className="text-2xl text-indigo-600 font-semibold border border-gray-300 rounded px-3 py-2"
              />
              <input
                name="location"
                value={editData.location}
                onChange={handleEditChange}
                className="text-lg text-gray-700 border border-gray-300 rounded px-3 py-2"
              />
              <textarea
                name="description"
                value={editData.description || ""}
                onChange={handleEditChange}
                className="text-gray-600 border border-gray-300 rounded px-3 py-2"
                rows={4}
                placeholder="Description"
              />
              <div className="flex gap-4">
                <button
                  onClick={handleSave}
                  className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg"
                >
                  Save
                </button>
                <button
                  onClick={() => setEditMode(false)}
                  className="px-6 py-3 bg-gray-300 hover:bg-gray-400 text-gray-800 rounded-lg"
                >
                  Cancel
                </button>
              </div>
            </>
          ) : (
            <>
              <h1 className="text-4xl font-extrabold text-gray-900">
                {product.title}
              </h1>
              <p className="text-3xl text-indigo-600 font-semibold">
                {product.price}
              </p>
              <p className="text-lg text-gray-700">
                <strong>Location:</strong> {product.location}
              </p>
              <p className="text-gray-600 max-w-lg">
                {product.description ||
                  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin ac mauris at lorem efficitur blandit."}
              </p>

              <div className="flex gap-6 mt-4">
                <button
                  className="flex-1 px-6 py-4 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold rounded-lg transition"
                  onClick={() => navigate("/")}
                >
                  Contact Us
                </button>
                <button
                  onClick={addToWishlist}
                  className="flex-1 px-6 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition"
                >
                  Wishlist
                </button>
              </div>

              {isAdmin && (
                <div className="flex gap-4 mt-6">
                  <button
                    onClick={() => setEditMode(true)}
                    className="px-5 py-3 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg"
                  >
                    Edit Property
                  </button>
                  <button
                    onClick={handleDelete}
                    className="px-5 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg"
                  >
                    Delete Property
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  ) : (
    navigate("/signup")
  );
};

export default Details;
