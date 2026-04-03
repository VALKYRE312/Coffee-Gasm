import React from "react";

export default function Contact() {
  return (
    <div className="bg-[#fff6ef] min-h-screen flex flex-col items-center pt-[110px] pb-12 px-4">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-bold text-[#3b200c]">Contact Us</h1>
        <p className="text-[#5a4635] max-w-xl mx-auto mt-3">
          We’d love to hear from you! Whether it’s feedback, collaboration, or a
          coffee chat — get in touch with us below.
        </p>
      </div>

      {/* Main Section */}
      <div className="w-full max-w-6xl flex flex-col md:flex-row gap-8">
        {/* Left Side - Contact Info + Map */}
        <div className="flex-1 space-y-5">
          {/* Contact Boxes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white shadow-md rounded-xl p-5 flex flex-col items-center text-center hover:shadow-lg transition">
              <span className="text-3xl text-[#8b4513] mb-2">📞</span>
              <h3 className="font-semibold text-[#3b200c]">Phone</h3>
              <p className="text-[#5a4635] mt-1">073306 63045</p>
            </div>
            <div className="bg-white shadow-md rounded-xl p-5 flex flex-col items-center text-center hover:shadow-lg transition">
              <span className="text-3xl text-[#8b4513] mb-2">💬</span>
              <h3 className="font-semibold text-[#3b200c]">WhatsApp</h3>
              <p className="text-[#5a4635] mt-1">082123234345</p>
            </div>
            <div className="bg-white shadow-md rounded-xl p-5 flex flex-col items-center text-center hover:shadow-lg transition">
              <span className="text-3xl text-[#8b4513] mb-2">✉</span>
              <h3 className="font-semibold text-[#3b200c]">Email</h3>
              <p className="text-[#5a4635] mt-1">support@coffeegasm.com</p>
            </div>
            <div className="bg-white shadow-md rounded-xl p-5 flex flex-col items-center text-center hover:shadow-lg transition">
              <span className="text-3xl text-[#8b4513] mb-2">🏠</span>
              <h3 className="font-semibold text-[#3b200c]">Our Café</h3>
              <p className="text-[#5a4635] mt-1">
                70B, Park Street, Kolkata, WB
              </p>
            </div>
          </div>

          {/* Map */}
          <div className="rounded-xl overflow-hidden shadow-md">
            <iframe
              title="Cafe Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3683.529008051295!2d88.3616113750822!3d22.53033483469726!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0277aab173e1f3%3A0x2c0a58b7c50c7b67!2sRoastery%20Coffee%20House%20%7C%20Kolkata!5e0!3m2!1sen!2sin!4v1694201234567!5m2!1sen!2sin"
              width="100%"
              height="220"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>

        {/* Right Side - Contact Form */}
        <div className="flex-1 bg-white rounded-xl shadow-md p-8">
          <h2 className="text-2xl font-bold text-[#3b200c] mb-3">Get In Touch</h2>
          <p className="text-[#5a4635] mb-6">
            Have a question or suggestion? Send us a message below!
          </p>
          <form className="space-y-4">
            <div>
              <label className="block text-sm text-[#3b200c] mb-1">Name</label>
              <input
                type="text"
                className="w-full border border-[#e0c3a3] rounded-lg p-2 focus:ring-2 focus:ring-[#a56b34] outline-none"
                placeholder="Enter your name"
              />
            </div>
            <div>
              <label className="block text-sm text-[#3b200c] mb-1">Email</label>
              <input
                type="email"
                className="w-full border border-[#e0c3a3] rounded-lg p-2 focus:ring-2 focus:ring-[#a56b34] outline-none"
                placeholder="Enter your email"
              />
            </div>
            <div>
              <label className="block text-sm text-[#3b200c] mb-1">Subject</label>
              <input
                type="text"
                className="w-full border border-[#e0c3a3] rounded-lg p-2 focus:ring-2 focus:ring-[#a56b34] outline-none"
                placeholder="What's this about?"
              />
            </div>
            <div>
              <label className="block text-sm text-[#3b200c] mb-1">Message</label>
              <textarea
                rows="4"
                className="w-full border border-[#e0c3a3] rounded-lg p-2 focus:ring-2 focus:ring-[#a56b34] outline-none"
                placeholder="Write your message..."
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-[#a56b34] text-white py-2 rounded-lg font-semibold hover:bg-[#8b5b2d] transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}