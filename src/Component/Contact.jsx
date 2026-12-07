
import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, Clock } from "lucide-react";
import Applayout from "../Layout/Applayout";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Send contact form details to WhatsApp
  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, subject, message } = formData;

    const whatsappMessage = `
Hello Jomed Technologies!

I would like to make an enquiry.

Full Name: ${name}
Email Address: ${email}
Subject: ${subject}

Message:
${message}

Thank you.
    `;

    const whatsappURL = `https://wa.me/2348161924676?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappURL, "_blank");
  };

  return (
    
    <Applayout id="contact" className="bg-purple-50 py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 py-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-purple-600 font-semibold uppercase tracking-widest text-sm mb-3">
            Get In Touch
          </p>

          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-5">
            Let's Talk About Your Needs
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Have a question or need more information about our services?
            We'd love to hear from you. Send us a message and our team
            will get back to you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* Contact Information */}
          <div className="bg-purple-700 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Contact Information
            </h3>

            <p className="text-purple-100 mb-10 leading-relaxed">
              Reach out to us through any of the channels below.
              We are always happy to assist you.
            </p>

            <div className="space-y-8">

              {/* Phone / WhatsApp */}
              <div className="flex items-start gap-4">
                <Phone size={22} className="mt-1 shrink-0" />

                <div>
                  <h4 className="font-semibold mb-1">
                    Phone / WhatsApp
                  </h4>

                  <a
                    href="https://wa.me/2348161924676"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-100 hover:text-white transition"
                  >
                    +234 816 192 4676
                  </a>
                </div>
              </div>

              {/* Email / Gmail */}
              <div className="flex items-start gap-4">
                <Mail size={22} className="mt-1 shrink-0" />

                <div>
                  <h4 className="font-semibold mb-1">
                    Email
                  </h4>

                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=jomedtechnologies01@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-100 hover:text-white transition break-all"
                  >
                    jomedtechnologies01@gmail.com
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4">
                <MapPin size={22} className="mt-1 shrink-0" />

                <div>
                  <h4 className="font-semibold mb-1">
                    Our Location
                  </h4>

                  <p className="text-purple-100">
                    Lagos, Nigeria
                  </p>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start gap-4">
                <Clock size={22} className="mt-1 shrink-0" />

                <div>
                  <h4 className="font-semibold mb-1">
                    Working Hours
                  </h4>

                  <p className="text-purple-100">
                    Monday - Friday
                  </p>

                  <p className="text-purple-100">
                    8:00 AM - 5:00 PM
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm p-8 md:p-10">

            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Send Us a Message
            </h3>

            <p className="text-gray-500 mb-8">
              Fill out the form below and we'll be in touch.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Name and Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
                  />
                </div>

              </div>

              {/* Subject */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Subject
                </label>

                <input
                  type="text"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is this regarding?"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Your Message
                </label>

                <textarea
                  name="message"
                  required
                  rows="6"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 resize-none transition"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-3 bg-purple-700 hover:bg-purple-800 text-white font-semibold px-8 py-4 rounded-lg transition duration-300 shadow-md hover:shadow-lg"
              >
                Send Message
                <Send size={18} />
              </button>

            </form>
          </div>

        </div>
      </div>
    </Applayout>
    
  );
}
