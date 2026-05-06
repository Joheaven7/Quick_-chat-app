import React, { useContext, useState } from 'react';
import assets from '../assets/assets';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { ChatContext } from '../../context/ChatContext';

const Sidebar = () => {
  const navigate = useNavigate();
  const { authUser, logout, onlineUsers } = useContext(AuthContext);
  const { users, selectedUser, setSelectedUser, unseenMessages } = useContext(ChatContext);
  const [search, setSearch] = useState('');

  // FIX: filter users by search input
  const filteredUsers = users.filter((u) =>
    u.fullName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      className={`bg-[#8118B2]/10 h-full p-5 rounded-r-xl overflow-y-scroll text-white ${
        selectedUser ? 'max-md:hidden' : ''
      }`}
    >
      <div className="pb-5">
        <div className="flex justify-between items-center">
          <img src={assets.logo} alt="logo" className="max-w-40" />
          <div className="relative py-2 group">
            <img
              src={assets.menu_icon}
              alt="Menu"
              className="max-h-5 cursor-pointer"
            />
            <div className="absolute top-full right-0 z-20 w-32 p-5 rounded-md bg-[#282142] border border-gray-600 text-gray-100 hidden group-hover:block">
              <p
                onClick={() => navigate('/profile')}
                className="cursor-pointer text-sm"
              >
                Edit Profile
              </p>
              <hr className="my-2 border-t border-gray-500" />
              {/* FIX: logout is now wired */}
              <p onClick={logout} className="cursor-pointer text-sm">
                Logout
              </p>
            </div>
          </div>
        </div>

        <div className="bg-[#282142] rounded-full flex items-center gap-2 py-3 px-4 mt-5">
          <img src={assets.search_icon} alt="Search" className="w-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent border-none outline-none text-white text-xs placeholder-[#c8c8c8] flex-1"
            placeholder="Search User..."
          />
        </div>
      </div>

      <div className="flex flex-col">
        {filteredUsers.map((user) => (
          <div
            key={user._id}
            onClick={() => setSelectedUser(user)}
            className={`relative flex items-center gap-2 p-2 pl-4 rounded cursor-pointer max-sm:text-sm hover:bg-[#282142]/60 transition-colors
              ${selectedUser?._id === user._id ? 'bg-[#282142]' : ''}`}
          >
            <div className="relative">
              <img
                src={user.profilePic || assets.avatar_icon}
                alt="Profile"
                className="w-9 aspect-square rounded-full object-cover"
              />
              {/* FIX: real online status from socket */}
              {onlineUsers.includes(user._id) && (
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-green-500 border-2 border-[#1c1033]" />
              )}
            </div>

            <div className="flex flex-col leading-5 flex-1 min-w-0">
              <p className="truncate">{user.fullName}</p>
              <span
                className={`text-xs ${
                  onlineUsers.includes(user._id)
                    ? 'text-green-400'
                    : 'text-neutral-400'
                }`}
              >
                {onlineUsers.includes(user._id) ? 'Online' : 'Offline'}
              </span>
            </div>

            {/* FIX: real unseen badge */}
            {unseenMessages[user._id] > 0 && (
              <p className="text-xs h-5 w-5 flex justify-center items-center rounded-full bg-violet-500 text-white flex-shrink-0">
                {unseenMessages[user._id]}
              </p>
            )}
          </div>
        ))}

        {filteredUsers.length === 0 && (
          <p className="text-center text-gray-500 text-sm mt-8">No users found</p>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
