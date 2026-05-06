import React, { useContext } from 'react';
import assets from '../assets/assets';
import { AuthContext } from '../../context/AuthContext';
import { ChatContext } from '../../context/ChatContext';

const RightSidebar = () => {
  const { logout, onlineUsers } = useContext(AuthContext);
  const { selectedUser } = useContext(ChatContext);

  if (!selectedUser) return null;

  const isOnline = onlineUsers.includes(selectedUser._id);

  return (
    <div className="bg-[#8118B2]/10 text-white w-full relative overflow-y-scroll max-md:hidden">
      <div className="pt-16 flex flex-col items-center gap-2 text-xs font-light mx-auto">
        <img
          src={selectedUser.profilePic || assets.avatar_icon}
          alt=""
          className="w-20 aspect-square rounded-full object-cover"
        />
        <h1 className="px-10 text-xl font-medium mx-auto flex items-center gap-2">
          {/* FIX: real online dot color based on socket */}
          <span
            className={`w-2 h-2 rounded-full ${isOnline ? 'bg-green-500' : 'bg-gray-500'}`}
          ></span>
          {selectedUser.fullName}
        </h1>
        <p className="px-10 mx-auto text-center text-gray-300">
          {selectedUser.bio || 'No bio'}
        </p>
      </div>

      <hr className="border-[#ffffff50] my-4" />

      <div className="px-5 text-xs">
        <p className="mb-2 text-gray-300">Shared Media</p>
        <p className="text-gray-500 italic">No shared media yet</p>
      </div>

      {/* FIX: logout is now actually wired */}
      <button
        onClick={logout}
        className="absolute bottom-5 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-purple-400 to-violet-600 text-white border-none text-sm font-light py-2 px-20 rounded-full cursor-pointer hover:opacity-90 transition-opacity"
      >
        Logout
      </button>
    </div>
  );
};

export default RightSidebar;
