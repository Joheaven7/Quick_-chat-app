import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import assets from '../assets/assets';

const ProfilePage = () => {
  const { authUser, updateProfile } = useContext(AuthContext);
  const [name, setName] = useState(authUser?.fullName || '');
  const [bio, setBio] = useState(authUser?.bio || '');
  const [selectedImg, setSelectedImg] = useState(null);   // base64 string
  const [previewImg, setPreviewImg] = useState(null);      // object URL for display
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // FIX: convert file to base64 before storing
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setPreviewImg(URL.createObjectURL(file));

    const reader = new FileReader();
    reader.onloadend = () => setSelectedImg(reader.result); // base64
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const body = {
        fullName: name,
        bio,
      };

      if (selectedImg) {
        body.profilePic = selectedImg;
      }

      const res = await updateProfile(body);

      if (res?.success) {
        navigate('/');
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="w-5/6 max-w-2xl bg-black/40 backdrop-blur-2xl text-white border-2 border-gray-600 flex items-center gap-10 max-sm:flex-col-reverse rounded-lg">
        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5 p-10 flex-1">
          <h3 className="text-lg">Profile Details</h3>

          <label htmlFor="avatar" className="flex items-center gap-3 cursor-pointer">
            <input
              type="file"
              id="avatar"
              accept="image/png,image/jpeg,image/jpg"
              hidden
              onChange={handleImageChange}
            />
            <img
              src={previewImg || authUser?.profilePic || assets.avatar_icon}
              alt="Profile"
              className="w-12 h-12 rounded-full object-cover"
            />
            Upload profile image
          </label>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your Name"
            className="p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500 bg-transparent"
            required
          />

          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            rows={3}
            maxLength={150}
            placeholder="Write your bio here..."
            className="p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500 bg-transparent"
          />

          <button
            type="submit"
            disabled={loading}
            className="bg-gradient-to-r from-purple-400 to-violet-600 text-white p-2 rounded-full text-lg cursor-pointer disabled:opacity-50"
          >
            {loading ? 'Saving...' : 'Save'}
          </button>
        </form>

        {/* Avatar preview */}
        <img
          src={previewImg || authUser?.profilePic || assets.logo_icon}
          alt="Preview"
          className="w-40 h-40 aspect-square mx-10 max-sm:mt-10 border border-gray-500 rounded-full object-cover"
        />
      </div>
    </div>
  );
};

export default ProfilePage;
