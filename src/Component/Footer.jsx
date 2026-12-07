
import React from "react";
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

import logo from "../assets/jomed logo full.jpeg";

export default function Footer() {
  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "/about" },
    { name: "Products", href: "/products" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
  ];

  const solutions = [
    "Medical Equipment Supply",
    "Hospital Equipment Installation",
    "Medical Equipment Maintenance",
    "Healthcare Technology Solutions",
  ];

  const socialLinks = [
    {
      name: "Facebook",
      href: "https://www.facebook.com/",
      icon: FaFacebookF,
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/",
      icon: FaInstagram,
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/company/145501945/",
      icon: FaLinkedinIn,
    },
  ];

  return (
    <footer className="bg-purple-950 text-white">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Company Information */}
          <div>
            <a href="#home" className="inline-block mb-5">
              <img
                src={logo}
                alt="JOMED Technologies Logo"
                className="h-16 w-auto object-contain"
              />
            </a>

            <p className="text-purple-200 text-sm leading-7">
              Providing reliable medical equipment and innovative
              healthcare solutions to improve patient care and
              support healthcare professionals.
            </p>

            {/* Social Media Icons */}
            <div className="flex gap-4 mt-6">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit our ${social.name} page`}
                    className="w-11 h-11 flex items-center justify-center rounded-full bg-purple-800 text-white hover:bg-white hover:text-purple-800 hover:-translate-y-1 transition-all duration-300"
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-purple-200 hover:text-white hover:translate-x-1 inline-block transition duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Solutions */}
          <div>
            <h3 className="text-lg font-bold mb-6">
              Our Solutions
            </h3>

            <ul className="space-y-4">
              {solutions.map((solution) => (
                <li
                  key={solution}
                  className="text-purple-200 text-sm leading-6"
                >
                  {solution}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-lg font-bold mb-6">
              Contact Us
            </h3>

            <ul className="space-y-5 text-purple-200 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={19} className="shrink-0" />
                <span>Lagos, Nigeria</span>
              </li>

              <li className="flex items-start gap-3">
                <Phone size={19} className="shrink-0" />
                <a
                  href="tel:+2348161924676"
                  className="hover:text-white transition"
                >
                  +234 816 192 4676
                </a>
              </li>

              <li className="flex items-start gap-3">
                <MessageCircle size={19} className="shrink-0" />
                <a
                  href="https://wa.me/2348161924676"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition"
                >
                  WhatsApp Us
                </a>
              </li>

              <li className="flex items-start gap-3">
                <Mail size={19} className="shrink-0" />
                <a
                  href="mailto:jomedtechnologies01@gmail.com"
                  className="hover:text-white transition break-all"
                >
                  jomedtechnologies01@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-purple-800">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-purple-300 text-sm text-center">
            © {new Date().getFullYear()} JOMED Technologies.
            All Rights Reserved.
          </p>

          <p className="text-purple-300 text-sm text-center">
            Your Trusted Medical Solutions Partner.
          </p>
        </div>
      </div>
    </footer>
  );
}
