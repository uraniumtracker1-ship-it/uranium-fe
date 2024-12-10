// ChatInterface.js
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axiosInstance from '../api/axios';

const ChatInterface = ({ categoryId }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const chatContainerRef = useRef(null);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const response = await axiosInstance.get(`/categories/${categoryId}/posts`);
        setMessages(response.data);
      } catch (error) {
        console.error('Error fetching messages:', error);
      }
    };

    if (categoryId) {
      fetchMessages();
    }
  }, [categoryId]);

  const handleMessageSubmit = async () => {
    if (newMessage.trim()) {
      try {
        await axiosInstance.post('/messages', {
          content: newMessage,
          categoryId,
          // Add any other relevant data, e.g., user ID
        });
        setNewMessage('');
        // Refetch messages to update the chat
        fetchMessages();
      } catch (error) {
        console.error('Error sending message:', error);
      }
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg p-4 max-h-1/2 overflow-y-auto">
      <div className="flex flex-col gap-4" ref={chatContainerRef}>
        <AnimatePresence>
          {messages.map((message, index) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="bg-gray-100 rounded-lg p-4"
            >
              <h3 className="font-bold">{message.user.name}</h3>
              <p>{message.content}</p>
              <p className="text-gray-500 text-sm">{message.user.timeAgo}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="flex items-center mt-4">
        <input
          type="text"
          className="flex-1 px-4 py-2 rounded-lg mr-4"
          placeholder="Type your message..."
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
        />
        <button
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
          onClick={handleMessageSubmit}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatInterface;