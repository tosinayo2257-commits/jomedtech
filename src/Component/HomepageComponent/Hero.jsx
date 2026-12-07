
import React from "react";
import heroImage from "../../assets/jomedhero.jpg";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative bg-gradient-to-br from-purple-50 via-white to-purple-100 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

          {/* Left Content */}
          <div className="space-y-7">

            <span className="inline-flex items-center gap-2 bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-semibold">
              <span className="w-2 h-2 bg-purple-700 rounded-full"></span>
              Your Partner in Healthcare Solutions
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-purple-950 leading-tight">
              Advancing Healthcare Through
              <span className="text-purple-700"> Innovative Medical Solutions.</span>
            </h1>

            <p className="text-gray-600 text-lg leading-8 max-w-xl">
              At JOMED Medical Solutions, we provide medical equipment,
              healthcare technology, installation and maintenance services
              designed to support healthcare professionals and improve
              healthcare delivery.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">

              <a
                href="products"
                className="border-2 border-purple-700 text-purple-800 px-8 py-4 rounded-lg font-semibold hover:bg-purple-700 hover:text-white transition duration-300"
              >
                Explore Our Products →
              </a>

              <a
                href="contact"
                className="border-2 border-purple-700 text-purple-800 px-8 py-4 rounded-lg font-semibold hover:bg-purple-700 hover:text-white transition duration-300"
              >
                Contact Us
              </a>

            </div>

            {/* Service Highlights */}
            <div className="flex flex-wrap gap-x-7 gap-y-4 pt-6">

              <div className="flex items-center gap-2 text-gray-700">
                <span className="text-purple-700 text-xl">✓</span>
                <span className="text-sm font-medium">
                  Quality Equipment
                </span>
              </div>

              <div className="flex items-center gap-2 text-gray-700">
                <span className="text-purple-700 text-xl">✓</span>
                <span className="text-sm font-medium">
                  Technical Support
                </span>
              </div>

              <div className="flex items-center gap-2 text-gray-700">
                <span className="text-purple-700 text-xl">✓</span>
                <span className="text-sm font-medium">
                  Reliable Solutions
                </span>
              </div>

            </div>
          </div>

          {/* Right Image */}
          <div className="relative">

            {/* Background Decoration */}
            <div className="absolute -top-8 -right-8 w-40 h-40 bg-purple-300 rounded-full blur-3xl opacity-40"></div>
            <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-purple-400 rounded-full blur-3xl opacity-30"></div>

            {/* Main Image */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src={heroImage}
                alt="Modern medical equipment and healthcare technology"
                className="w-full h-[450px] sm:h-[650px] lg:h-[820px] object-cover"
              />
            </div>

            {/* Floating Information Card */}
            <div className="absolute -bottom-6 -left-4 sm:-left-8 bg-white p-5 rounded-xl shadow-xl max-w-xs">
              <div className="flex items-center gap-3">

                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-2xl">
                  🏥
                </div>

                <div>
                  <h3 className="font-bold text-purple-950">
                    Healthcare Technology
                  </h3>
                  <p className="text-sm text-gray-500">
                    Equipment, Installation & Support
                  </p>
                </div>

              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
