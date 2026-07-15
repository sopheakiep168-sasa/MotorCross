import React, { useState } from "react";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) return;
    console.log("Contact form submitted:", form);
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      {/* Hero */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-gray-800">
          Get In <span className="text-red-500">Touch</span>
        </h1>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Questions about a bike, a booking, or just want to say hi? Send us a
          message below.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Contact Info */}
        <div className="space-y-6">
          <div className="p-6 rounded-xl shadow-[0px_0px_6px_gray] hover:shadow-[0px_0px_10px_red] transition-all duration-300">
            <h3 className="font-bold text-gray-800 mb-1">Location</h3>
            <p className="text-gray-600 text-sm">Battambang, Cambodia</p>
          </div>
          <div className="p-6 rounded-xl shadow-[0px_0px_6px_gray] hover:shadow-[0px_0px_10px_red] transition-all duration-300">
            <h3 className="font-bold text-gray-800 mb-1"> Phone</h3>
            <p className="text-gray-600 text-sm">+855 964 316 061</p>
          </div>
          <div className="p-6 rounded-xl shadow-[0px_0px_6px_gray] hover:shadow-[0px_0px_10px_red] transition-all duration-300">
            <h3 className="font-bold text-gray-800 mb-1"> Email</h3>
            <p className="text-gray-600 text-sm">sopheak@gmail.com</p>
          </div>
        </div>

        {/* Form */}
        <div className="p-8 rounded-xl shadow-[0px_0px_6px_gray]">
          {sent && (
            <p className="mb-4 text-green-600 text-sm font-medium">
              Message sent! We'll get back to you soon.
            </p>
          )}

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
              placeholder="Your name"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
              placeholder="you@example.com"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Message
            </label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows="4"
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
              placeholder="How can we help?"
            ></textarea>
          </div>

          <button
            onClick={handleSubmit}
            className="w-full bg-red-500 hover:bg-red-800 text-white font-medium px-6 py-2.5 rounded transition-colors"
          >
            Send Message
          </button>
        </div>
      </div>
    </div>
  );
}

export default Contact;