import { useState } from "react";

const MyProfile = () => {
  const [isEditMode, setIsEditMode] = useState(false);
  const [avatar, setAvatar] = useState(null);
  const [preview, setPreview] = useState(null);
  const [email, setEmail] = useState("johndoe@example.com");
  const [phone, setPhone] = useState("9876543210");

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    setAvatar(file);
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSave = () => {
    // Perform validation or API call here
    setIsEditMode(false);
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white shadow-lg rounded-lg mt-10">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">My Profile</h2>
        <button
          onClick={() => (isEditMode ? handleSave() : setIsEditMode(true))}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          {isEditMode ? "Save" : "Edit"}
        </button>
      </div>

      <div className="flex flex-col items-center gap-4 mb-6">
        <div className="relative">
          <img
            src={
              preview ||
              "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            }
            alt="avatar"
            className="w-28 h-28 rounded-full object-cover border"
          />
          {isEditMode && (
            <label
              htmlFor="avatarUpload"
              className="absolute bottom-0 right-0 bg-blue-600 text-white p-1 rounded-full cursor-pointer"
              title="Change Avatar"
            >
              ✎
              <input
                type="file"
                id="avatarUpload"
                onChange={handleAvatarChange}
                accept="image/*"
                className="hidden"
              />
            </label>
          )}
        </div>
      </div>

      <div className="space-y-4">
        {/* Email */}
        <div>
          <label className="block text-gray-700 mb-1">Email</label>
          {isEditMode ? (
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border px-3 py-2 rounded focus:outline-none focus:ring focus:border-blue-400"
            />
          ) : (
            <p className="text-gray-800">{email}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label className="block text-gray-700 mb-1">Phone</label>
          {isEditMode ? (
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full border px-3 py-2 rounded focus:outline-none focus:ring focus:border-blue-400"
            />
          ) : (
            <p className="text-gray-800">{phone}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyProfile;
