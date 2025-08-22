import React, { use, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const [state, setState] = React.useState("login");
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [avatar, setAvatar] = React.useState(null);
  const [avatarPreview, setAvatarPreview] = React.useState(null);

  const navigate = useNavigate();

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    setAvatar(file);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmitSignup = async(e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("phone", phone);
    formData.append("password", password);  
    if (avatar) {
      formData.append("avatar", avatar);
    }

    
    try {
      const { data } = await axios.post(
        "https://estate-server-hx7d.onrender.com/api/v1/auth/register",
        formData
      );

      if (data.success) {
        setState("login");
        setName("");
        setEmail("");
        setPhone("");
        setPassword("");
        setAvatar(null);
        setAvatarPreview(null);
        toast.success("Registration successful! Please login.");
      }else { 
        toast.error(data.message || "Registration failed. Please try again.");
      }
      

    } catch (error) {
      console.log(error);
       toast.error(error.message)
      
    }

    
    
  } 

   const handleSubmitLogin = async (e) => {
     e.preventDefault();

     const userData = {
      email,password
     }

     try {
       const { data } = await axios.post(
         "https://estate-server-hx7d.onrender.com/api/v1/auth/signin",
         userData
       );

       if (data.success) {
         console.log(data);
          toast.success("Login successful!");
         
        localStorage.setItem("accessToken", data.data.accessToken);
        localStorage.setItem(
          "user",
          JSON.stringify(data.data.data.userWithoutPassword)
        );

        navigate("/");

       } else {
         toast.error(data.message || "Login failed. Please try again.");
       }
     } catch (error) {
       console.log(error);
       toast.error(error.message);
     }

  
   }; 

      useEffect(() => {
        navigate("/signup");
      }, [state]);

  return (
    <form className="flex flex-col gap-4 m-auto items-center p-6 sm:p-8 py-12 w-[90%] max-w-sm rounded-lg shadow-xl border border-gray-200 bg-white mt-7">
      {/* Avatar Upload */}
      {state === "register" && (
        <div className="relative w-24 h-24 mb-2">
          <label htmlFor="avatar" className="cursor-pointer">
            <img
              src={
                avatarPreview ||
                "https://www.w3schools.com/howto/img_avatar.png"
              }
              alt="avatar"
              className="rounded-full w-24 h-24 object-cover border-2 border-indigo-500"
            />
            <input
              id="avatar"
              type="file"
              accept="image/*"
              onChange={handleAvatarChange}
              className="hidden"
            />
          </label>
        </div>
      )}

      <p className="text-2xl font-medium">
        <span className="text-indigo-500">User</span>{" "}
        {state === "login" ? "Login" : "Sign Up"}
      </p>

      {/* Name */}
      {state === "register" && (
        <div className="w-full">
          <p>Name</p>
          <input
            onChange={(e) => setName(e.target.value)}
            value={name}
            placeholder="Type here"
            className="border border-gray-200 rounded w-full p-2 mt-1 outline-indigo-500"
            type="text"
            required
          />
        </div>
      )}

      {/* Email */}
      <div className="w-full">
        <p>Email</p>
        <input
          onChange={(e) => setEmail(e.target.value)}
          value={email}
          placeholder="Type here"
          className="border border-gray-200 rounded w-full p-2 mt-1 outline-indigo-500"
          type="email"
          required
        />
      </div>

      {/* Phone */}
      {state === "register" && (
        <div className="w-full">
          <p>Phone</p>
          <input
            onChange={(e) => setPhone(e.target.value)}
            value={phone}
            placeholder="Type here"
            className="border border-gray-200 rounded w-full p-2 mt-1 outline-indigo-500"
            type="tel"
            required
          />
        </div>
      )}

      {/* Password */}
      <div className="w-full">
        <p>Password</p>
        <input
          onChange={(e) => setPassword(e.target.value)}
          value={password}
          placeholder="Type here"
          className="border border-gray-200 rounded w-full p-2 mt-1 outline-indigo-500"
          type="password"
          required
        />
      </div>

      {/* Toggle Link */}
      {state === "register" ? (
        <p className="text-sm text-center">
          Already have an account?{" "}
          <span
            onClick={() => setState("login")}
            className="text-indigo-500 cursor-pointer"
          >
            Click here
          </span>
        </p>
      ) : (
        <p className="text-sm text-center">
          Don’t have an account?{" "}
          <span
            onClick={() => setState("register")}
            className="text-indigo-500 cursor-pointer"
          >
            Click here
          </span>
        </p>
      )}

      {/* Submit Button */}
    {state === "register" &&<button
      onClick={handleSubmitSignup}
      type="submit"
      className="bg-indigo-500 hover:bg-indigo-600 transition-all text-white w-full py-2 rounded-md cursor-pointer"
    >
      Create Account
    </button>}
      {state === "login" && <button
        onClick={handleSubmitLogin}
        type="submit"
        className="bg-indigo-500 hover:bg-indigo-600 transition-all text-white w-full py-2 rounded-md cursor-pointer"
      >
        Login
      </button>}
    </form>
  );
};

export default Signup;
