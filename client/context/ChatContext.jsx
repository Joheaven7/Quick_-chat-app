import { createContext, useContext, useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import toast from 'react-hot-toast';

export const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const { axios, socket } = useContext(AuthContext);

  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [unseenMessages, setUnseenMessages] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // ── FETCH USERS FOR SIDEBAR ───────────────────────────────
  const getUsers = async () => {
    try {
      const { data } = await axios.get('/api/messages/users');
      if (data.success) {
        setUsers(data.users);
        setUnseenMessages(data.unseenMessages);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // ── FETCH MESSAGES FOR SELECTED USER ─────────────────────
  const getMessages = async (userId) => {
    setIsLoading(true);
    try {
      const { data } = await axios.get(`/api/messages/${userId}`);
      if (data.success) {
        setMessages(data.messages);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // ── SEND MESSAGE ──────────────────────────────────────────
  const sendMessage = async (messageData) => {
    try {
      const { data } = await axios.post(
        `/api/messages/send/${selectedUser._id}`,
        messageData
      );
      if (data.success) {
        setMessages((prev) => [...prev, data.newMessage]);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // ── LISTEN FOR INCOMING SOCKET MESSAGES ──────────────────
  useEffect(() => {
    if (!socket) return;

    socket.on('newMessage', (message) => {
      if (selectedUser && message.senderId === selectedUser._id) {
        // Mark as seen immediately since chat is open
        setMessages((prev) => [...prev, { ...message, seen: true }]);
        axios.put(`/api/messages/mark/${message._id}`).catch(() => {});
      } else {
        // Increment unseen badge
        setUnseenMessages((prev) => ({
          ...prev,
          [message.senderId]: (prev[message.senderId] || 0) + 1,
        }));
      }
    });

    return () => {
      socket.off('newMessage');
    };
  }, [socket, selectedUser]);

  // ── LOAD MESSAGES WHEN USER IS SELECTED ──────────────────
  useEffect(() => {
    if (selectedUser) {
      getMessages(selectedUser._id);
      // Clear unseen badge for this user
      setUnseenMessages((prev) => {
        const updated = { ...prev };
        delete updated[selectedUser._id];
        return updated;
      });
    }
  }, [selectedUser]);

  const value = {
    users,
    getUsers,
    selectedUser,
    setSelectedUser,
    messages,
    sendMessage,
    isLoading,
    unseenMessages,
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
};
