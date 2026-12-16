"use client";

import { useState} from "react";

export default function SupportPage() {

  // ✅ State to hold form data
  const [formData, setFormData] = useState(() => {
  // ✅ Runs once when component initializes
  if (typeof window !== "undefined") {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      const user = JSON.parse(storedUser);

      return {
        name: user.name,
        email: user.email,
        subject: "",
        message: "",
      };
    }
  }

  return {
    name: "",
    email: "",
    subject: "",
    message: "",
  };
});

  // ✅ Handles typing in inputs (only subject & message really matter now)
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ✅ Runs once when page loads
 

  // ✅ Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      // 🔥 Get JWT token (VERY IMPORTANT for backend auth)
      const token = localStorage.getItem("authToken");

      const res = await fetch("https://egerconnectbackend.onrender.com/api/support/messages/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",

          // 🔐 SEND TOKEN → this is what tells backend who the user is
          "Authorization": `Bearer ${token}`,
        },

        // ❗ IMPORTANT: DO NOT SEND name/email anymore
        // Backend will use request.user instead (secure)
        body: JSON.stringify({
          subject: formData.subject,
          message: formData.message,
        }),
      });

      if (res.ok) {
        alert("Your message has been sent!");

        // ✅ Reset only subject & message (keep name/email)
        setFormData((prev) => ({
          ...prev,
          subject: "",
          message: "",
        }));
      } else {
        alert("Failed to send message.");
      }
    } catch (error) {
      console.error(error);
      alert("Error sending message.");
    }
  };

  return (
    <section className="w-full min-h-screen bg-white py-12">
      <div className="max-w-3xl mx-auto px-4">

        {/* Title */}
        <h1 className="text-3xl font-bold mb-6 text-center">
          Contact Support
        </h1>

        <p className="text-center text-gray-600 mb-8">
          Have questions or need help? Fill out the form below.
        </p>

        {/* 🔥 Show logged-in user (better UX) */}
        <p className="text-sm text-gray-500 mb-4">
          Logged in as: <strong>{formData.name}</strong> ({formData.email})
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* 🔒 Name (read-only, cannot be changed) */}
          <input
            type="text"
            name="name"
            value={formData.name}
            readOnly
            className="w-full bg-gray-100 border border-gray-300 rounded-lg px-4 py-2 cursor-not-allowed"
          />

          {/* 🔒 Email (read-only, cannot be changed) */}
          <input
            type="email"
            name="email"
            value={formData.email}
            readOnly
            className="w-full bg-gray-100 border border-gray-300 rounded-lg px-4 py-2 cursor-not-allowed"
          />

          {/* ✅ Subject (user can type) */}
          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="Subject"
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-brand"
          />

          {/* ✅ Message (user can type) */}
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Your question or issue"
            required
            rows={5}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-brand"
          />

          {/* Submit */}
          <button
            type="submit"
            className="bg-brand text-white px-6 py-2 rounded-md hover:opacity-90"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}