"use client"

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, User, Calendar, MessageSquare, LogOut, Trash2, Eye, EyeOff } from "lucide-react";

const initialMessages = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    phone: "+1 (555) 123-4567",
    service: "Website Development",
    message: "I am interested in building a new e-commerce website. Please contact me.",
    date: "2025-09-20",
    read: false,
  },
  {
    id: 2,
    name: "Priya Singh",
    email: "priya@company.com",
    phone: "+91 9876543210",
    service: "Android App Development",
    message: "Looking for a fitness app for my gym members.",
    date: "2025-09-19",
    read: false,
  },
  // ...add more sample messages here
];

export default function DashboardMain() {
  const [messages, setMessages] = useState(initialMessages);
  const router = useRouter();

  // Count of unread messages
  const unreadCount = messages.filter(msg => !msg.read).length;

  // Mark as read/unread
  const handleToggleRead = (id: number) => {
    setMessages(messages.map(msg =>
      msg.id === id ? { ...msg, read: !msg.read } : msg
    ));
  };

  // Only allow delete if message is read
  const handleDelete = (id: number) => {
    const msg = messages.find(m => m.id === id);
    if (msg && msg.read) {
      setMessages(messages.filter(msg => msg.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f7fb] dark:bg-[#181a20] flex flex-col font-sans">
      <header className="bg-[#232a36] dark:bg-[#232a36] text-white py-6 px-4 sm:px-10 flex items-center justify-between shadow-md border-b border-[#e3e6ee] dark:border-[#232a36]">
        <h1 className="text-3xl font-extrabold tracking-tight">Admin Dashboard</h1>
        <button
          className="flex items-center gap-2 bg-[#e3e6ee] hover:bg-[#d1d5db] dark:bg-[#232a36] dark:hover:bg-[#2c3240] px-5 py-2 rounded-lg font-semibold transition-all duration-200 shadow-sm border border-[#d1d5db] dark:border-[#232a36]"
          onClick={() => router.replace('/dashboard')}
        >
          <LogOut className="w-5 h-5" /> Logout
        </button>
      </header>
      <main className="flex-1 flex flex-col items-center justify-start py-6 px-2 sm:px-8">
        <div className="w-full">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-[#232a36] dark:text-white">Website Messages</h2>
            <div className="flex items-center gap-2 text-base font-semibold text-[#ea580c] dark:text-[#fdba74] bg-[#fff7ed] dark:bg-[#232a36] px-4 py-2 rounded-lg shadow">
              <EyeOff className="w-5 h-5 mr-1" />
              <span>{unreadCount} Unread</span>
            </div>
          </div>
          <div className="bg-white dark:bg-[#232a36] rounded-2xl shadow-lg border border-[#e3e6ee] dark:border-[#232a36] p-2 sm:p-6 overflow-x-auto">
            <div className="w-full overflow-x-auto">
              <table className="min-w-full text-sm sm:text-base">
                <thead>
                  <tr className="bg-[#e3e6ee] dark:bg-[#232a36] text-[#232a36] dark:text-white">
                    <th className="py-3 px-2 sm:px-4 text-left font-bold border-b border-[#e3e6ee] dark:border-[#232a36]">Name <User className="inline w-4 h-4 ml-1 align-text-bottom" /></th>
                    <th className="py-3 px-2 sm:px-4 text-left font-bold border-b border-[#e3e6ee] dark:border-[#232a36]">Email <Mail className="inline w-4 h-4 ml-1 align-text-bottom" /></th>
                    <th className="py-3 px-2 sm:px-4 text-left font-bold border-b border-[#e3e6ee] dark:border-[#232a36]">Phone</th>
                    <th className="py-3 px-2 sm:px-4 text-left font-bold border-b border-[#e3e6ee] dark:border-[#232a36]">Service</th>
                    <th className="py-3 px-2 sm:px-4 text-left font-bold border-b border-[#e3e6ee] dark:border-[#232a36]">Message <MessageSquare className="inline w-4 h-4 ml-1 align-text-bottom" /></th>
                    <th className="py-3 px-2 sm:px-4 text-left font-bold border-b border-[#e3e6ee] dark:border-[#232a36]">Date <Calendar className="inline w-4 h-4 ml-1 align-text-bottom" /></th>
                    <th className="py-3 px-2 sm:px-4 text-center font-bold border-b border-[#e3e6ee] dark:border-[#232a36]">Read/Unread</th>
                    <th className="py-3 px-2 sm:px-4 text-center font-bold border-b border-[#e3e6ee] dark:border-[#232a36]">Delete</th>
                  </tr>
                </thead>
                <tbody>
                  {messages.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="py-8 text-center text-[#6b7280] dark:text-[#a1a1aa] text-lg">No messages found.</td>
                    </tr>
                  ) : (
                    messages.map(msg => (
                      <tr key={msg.id} className="border-b border-[#e3e6ee] dark:border-[#232a36] hover:bg-[#f3f4f6] dark:hover:bg-[#232a36] transition-colors duration-150">
                        <td className="py-3 px-2 sm:px-4 font-medium text-[#232a36] dark:text-white whitespace-nowrap">{msg.name}</td>
                        <td className="py-3 px-2 sm:px-4 whitespace-nowrap">
                          <a href={`mailto:${msg.email}`} className="font-semibold text-[#2563eb] dark:text-[#60a5fa] hover:underline break-all">{msg.email}</a>
                        </td>
                        <td className="py-3 px-2 sm:px-4 whitespace-nowrap font-semibold text-[#059669] dark:text-[#34d399]">{msg.phone}</td>
                        <td className="py-3 px-2 sm:px-4 whitespace-nowrap font-semibold text-[#ea580c] dark:text-[#fdba74]">{msg.service}</td>
                        <td className="py-3 px-2 sm:px-4 text-[#374151] dark:text-[#d1d5db] max-w-xs break-words">{msg.message}</td>
                        <td className="py-3 px-2 sm:px-4 whitespace-nowrap font-semibold text-[#7c3aed] dark:text-[#c4b5fd]">{msg.date}</td>
                        <td className="py-3 px-2 sm:px-4 text-center">
                          <button onClick={() => handleToggleRead(msg.id)} className={`p-2 rounded-full transition-colors border border-transparent ${msg.read ? 'hover:bg-blue-100 dark:hover:bg-blue-900' : 'hover:bg-yellow-100 dark:hover:bg-yellow-900'}`} title={msg.read ? 'Mark as Unread' : 'Mark as Read'}>
                            {msg.read ? <Eye className="w-5 h-5 text-blue-500" /> : <EyeOff className="w-5 h-5 text-yellow-500" />}
                          </button>
                        </td>
                        <td className="py-3 px-2 sm:px-4 text-center">
                          <button
                            onClick={() => handleDelete(msg.id)}
                            className={`p-2 rounded-full transition-colors border border-transparent ${msg.read ? 'hover:bg-red-100 dark:hover:bg-red-900 cursor-pointer' : 'bg-gray-100 dark:bg-gray-800 cursor-not-allowed opacity-50'}`}
                            title={msg.read ? 'Delete' : 'Mark as read to delete'}
                            disabled={!msg.read}
                          >
                            <Trash2 className="w-5 h-5 text-red-500" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
