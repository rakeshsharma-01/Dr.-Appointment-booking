import React from "react";
import { useSelector } from "react-redux";
import profile from "../assets/profile_pic.png";
// import RvZYfYe from "../assets/shardha.jpg"

const MyProfile = () => {
  const user = useSelector((state) => state.auth.user);

  if (!user) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-lg font-medium text-white">Loading user data...</p>
      </div>
    );
  }

  return (

    <div>
      
    <div className="flex justify-center items-center mt-8">
      <div className="bg-white shadow-2xl rounded-xl p-10 w-[800px] h-[600px] mb-6 border-2px border-purple-300 relative">
     <div className=" h-52 w-[802px] absolute top-0 rounded-2xl overflow-hidden object-cover -mx-10 inline-block">
  <img
    src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80

"
    alt="user.avatar"
    className="w-[802px] h-[52] object-contain border-4 border-white shadow-md"
  />
</div>

        <div className="absolute top-[160px] ml-28 transform -translate-x-1/2">
          <img
           src={user.avtar}
            alt="user.avtar"
            className="w-32 h-32 rounded-full border-4 border-white shadow-md"
          />
        </div>

        <div className="mt-[255px] mr-48 text-center">
          <h1 className="text-2xl -ml-[335px] font-bold text-gray-800 mb-1">{user.fullname}</h1>
          <p className="text-md text-nuteral-300 -ml-[285px] mb-4">{user.email}</p>

          <div className="border border-neutral-400 w-[650px] rounded-md p-4 ml-11 text-left shadow-xl">
            <p><strong>Role:</strong> {user.role || "Patient"}</p>
            <p className=""><strong>Email:</strong> {user.email}</p>
            <p><strong>Account Created:</strong> {new Date(user.createdAt).toLocaleString()}</p>
            {/* Add more fields as needed */}
          </div>

          <button
            onClick={() => alert("Profile Edit Coming Soon")}
            className="mt-6 ml-44 bg-purple-600 text-white px-6 py-2 rounded-full hover:bg-purple-700 transition-all"
          >
            Edit Profile
          </button>
        </div>
      </div>
    </div>
    </div>
  );
};

export default MyProfile;
