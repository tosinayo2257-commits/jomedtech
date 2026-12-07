
import React from "react";
import {
  Stethoscope,
  Monitor,
  Activity,
  Wrench,
  Hospital,
  ShieldCheck,
  ArrowUpRight
} from "lucide-react";
import Applayout from "../Layout/Applayout";

const services = [
  {
    icon: Stethoscope,
    title: "Medical Equipment Supply",
    description:
      "We provide quality medical equipment and healthcare products to hospitals, clinics, and healthcare professionals.",
  },
  {
    icon: Monitor,
    title: "Medical Imaging Solutions",
    description:
      "We provide medical imaging equipment and solutions to support accurate diagnosis and effective patient care.",
  },
  {
    icon: Activity,
    title: "Healthcare Technology",
    description:
      "We deliver innovative healthcare technology solutions designed to improve healthcare delivery and efficiency.",
  },
  {
    icon: Wrench,
    title: "Equipment Installation & Maintenance",
    description:
      "We provide professional installation, servicing, troubleshooting, and maintenance of medical equipment.",
  },
  {
    icon: Hospital,
    title: "Hospital Equipment Solutions",
    description:
      "We support healthcare facilities with essential hospital equipment and customized equipment solutions.",
  },
  {
    icon: ShieldCheck,
    title: "Technical Support & Consultancy",
    description:
      "We offer technical guidance and support to help healthcare facilities maintain reliable medical equipment.",
  },
];

export default function Services() {
  return (
    
    <Applayout id="services"
      className="bg-white py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-6 py-6">

        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">

          <p className="text-purple-600 font-semibold uppercase tracking-widest text-sm mb-3">
            What We Offer
          </p>

          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-5">
            Our <span className="text-purple-700">Services</span>
          </h2>

          <p className="text-gray-600 leading-relaxed">
            At Jomed Technologies, we are committed to providing
            innovative medical equipment and healthcare technology
            solutions that improve healthcare delivery and patient care.
          </p>

        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
                key={index}
                className="group bg-purple-50 border border-purple-100 rounded-2xl p-8 hover:bg-purple-700 hover:border-purple-700 hover:shadow-xl transition-all duration-300"
              >

                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-purple-100 flex items-center justify-center mb-6 group-hover:bg-white/20 transition">
                  <Icon
                    size={28}
                    className="text-purple-700 group-hover:text-white transition"
                  />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-white transition">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed mb-6 group-hover:text-purple-100 transition">
                  {service.description}
                </p>

                {/* Learn More */}
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-purple-700 font-semibold group-hover:text-white transition"
                >
                  Enquire Now
                  <ArrowUpRight
                    size={18}
                    className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                  />
                </a>

              </div>
            );
          })}

        </div>

        {/* Bottom CTA */}
        <div className="mt-16 bg-purple-700 rounded-2xl p-8 md:p-12 text-center">

          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Need a Reliable Healthcare Technology Partner?
          </h3>

          <p className="text-purple-100 max-w-2xl mx-auto mb-8 leading-relaxed">
            Let us help you find the right medical equipment and
            technology solutions for your healthcare facility.
          </p>

          <a
            href="contact"
            className="inline-flex items-center gap-2 bg-white text-purple-700 font-semibold px-8 py-4 rounded-lg hover:bg-purple-50 transition duration-300"
          >
            Contact Us
            <ArrowUpRight size={18} />
          </a>

        </div>

      </div>
    </Applayout>
    
  );
}
