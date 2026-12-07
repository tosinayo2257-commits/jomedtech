
import React from "react";
import aboutImage from "../assets/jomedabout.png";

export default function About() {
  return (
    <section id="about" className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-stretch">

          {/* Left: Image */}
          <div className="relative flex">

            {/* Decorative Circle */}
            <div className="absolute -top-5 -left-5 w-32 h-32 bg-purple-100 rounded-full"></div>

            {/* Image Container */}
            <div className="relative w-full h-full min-h-[500px] rounded-3xl overflow-hidden shadow-xl bg-purple-50 flex items-center justify-center">
              <img
                src={aboutImage}
                alt="Medical equipment and healthcare professionals"
                className="w-full h-full object-contain"
              />
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-7 -right-3 sm:-right-7 bg-purple-800 text-white p-6 rounded-2xl shadow-xl z-10">
              <h3 className="text-2xl font-bold">
                JOMED
              </h3>

              <p className="text-purple-200 text-sm mt-1">
                Medical Solutions
              </p>
            </div>

          </div>

          {/* Right: Content */}
          <div className="space-y-3">

            <span className="inline-block bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-semibold">
              ABOUT JOMED
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-purple-950 leading-tight">
              Your Trusted Partner in
              <span className="text-purple-700"> Medical Solutions</span>
            </h2>

            <p className="text-gray-600 leading-8">
              JOMED Technologies is committed to providing
              reliable medical equipment, healthcare technology
              and technical support to hospitals, clinics and
              other healthcare facilities.
            </p>

            <p className="text-gray-600 leading-8">
              We understand the importance of dependable medical
              equipment in healthcare delivery. That is why we
              focus on providing quality products, professional
              installation, maintenance and customer support
              tailored to the needs of healthcare providers.
            </p>

            {/* Mission and Vision */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-3">

              <div className="bg-purple-50 p-5 rounded-xl border-l-4 border-purple-700">
                <div className="text-2xl mb-3">🎯</div>

                <h3 className="text-lg font-bold text-purple-950 mb-2">
                  Our Mission
                </h3>

                <p className="text-gray-600 text-sm leading-7">
                  To make quality medical equipment and reliable
                  healthcare solutions accessible to healthcare
                  providers.
                </p>
              </div>

              <div className="bg-purple-50 p-5 rounded-xl border-l-4 border-purple-700">
                <div className="text-2xl mb-3">👁️</div>

                <h3 className="text-lg font-bold text-purple-950 mb-2">
                  Our Vision
                </h3>

                <p className="text-gray-600 text-sm leading-7">
                  To contribute to better healthcare delivery
                  through innovation, quality and dependable
                  medical technology.
                </p>
              </div>

            </div>

            {/* Why Choose Us */}
            <div className="pt-3">

              <h3 className="text-lg font-bold text-purple-950 mb-4">
                Why Choose JOMED?
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                {[
                  "Quality Medical Equipment",
                  "Professional Technical Support",
                  "Reliable Installation Services",
                  "Customer-Focused Solutions",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">

                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-purple-100 text-purple-700 font-bold text-sm">
                      ✓
                    </span>

                    <span className="text-gray-700 text-sm font-medium">
                      {item}
                    </span>

                  </div>
                ))}

              </div>
            </div>

            {/* Button */}
            <div className="pt-5">
              <a
                href="services"
                className="inline-block bg-purple-700 text-white px-8 py-4 rounded-lg font-semibold hover:bg-purple-900 transition duration-300 shadow-lg shadow-purple-200"
              >
                Explore Our Services →
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
