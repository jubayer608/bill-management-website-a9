import { use, useState } from "react";
import { AuthContext } from "../Provider/AuthProvider";

const Profile = () => {
    const{user}=use(AuthContext)
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.displayName || "");
  const [photoURL, setPhotoURL] = useState(user?.photoURL || "https://i.ibb.co/yYn7rBW/default-user.png");

  const handleSubmit = (e) => {
    e.preventDefault();

    // এখানে তুমি Firebase বা অন্য API দিয়ে ইউজারের তথ্য আপডেট করতে পারো
    console.log("Submitting:", { name, photoURL });

    // আপডেটের পর এডিট মোড বন্ধ করে দাও
    setEditing(false);
  };

  const handleCancel = () => {
    // পূর্বের মানে ফিরে যাও
    setName(user?.displayName || "");
    setPhotoURL(user?.photoURL || "");
    setEditing(false);
  };

  return (
    <div className="min-h-screen mt-10 w-10/12 mx-auto flex flex-col items-center justify-center bg-gradient-to-b from-gray-900 to-gray-800 text-white px-4">
      <img
        src={photoURL}
        alt="Profile"
        className="w-40 h-40 rounded-full object-cover border-4 border-green-500 shadow-md mb-4"
      />

      {!editing ? (
        <>
          <h2 className="text-xl font-bold mb-2">{name}</h2>
          <button
            onClick={() => setEditing(true)}
            className="bg-green-600 px-4 py-2 rounded hover:bg-green-500 transition"
          >
            Edit Profile
          </button>
        </>
      ) : (
        <form onSubmit={handleSubmit} className="w-full max-w-xs flex flex-col gap-3 items-center">
          <div className="w-full">
            <label className="block text-sm mb-1">Name</label>
            <input
              type="text"
              className="w-full px-3 py-2 rounded bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-green-500"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="w-full">
            <label className="block text-sm mb-1">PhotoURL</label>
            <input
              type="text"
              className="w-full px-3 py-2 rounded bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-green-500"
              value={photoURL}
              onChange={(e) => setPhotoURL(e.target.value)}
            />
          </div>

          <div className="flex gap-3 mt-3">
            <button
              type="submit"
              className="bg-green-600 px-4 py-2 rounded hover:bg-green-500 transition"
            >
              Submit
            </button>
            <button
              type="button"
              onClick={handleCancel}
              className="bg-gray-600 px-4 py-2 rounded hover:bg-gray-500 transition"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default Profile;
