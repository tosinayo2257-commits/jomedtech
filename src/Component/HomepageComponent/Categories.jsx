
import React from "react";

export default function Categories() {
  const categories = [
    {
      icon: "🩺",
      name: "Diagnostic Equipment",
      description:
        "Equipment used for medical examinations, testing and diagnosis.",
    },
    {
      icon: "🩻",
      name: "Medical Imaging",
      description:
        "Imaging equipment and solutions for accurate medical diagnosis.",
    },
    {
      icon: "🫀",
      name: "Patient Monitoring",
      description:
        "Reliable monitoring devices for tracking patients' vital signs.",
    },
    {
      icon: "🏥",
      name: "Hospital Equipment",
      description:
        "Essential equipment and supplies for modern healthcare facilities.",
    },
    {
      icon: "🛏️",
      name: "Hospital Furniture",
      description:
        "Hospital beds, examination couches and other healthcare furniture.",
    },
    {
      icon: "🔬",
      name: "Laboratory Equipment",
      description:
        "Equipment and instruments for laboratory testing and research.",
    },
    {
      icon: "⚕️",
      name: "Surgical Equipment",
      description:
        "Medical instruments and equipment for surgical procedures.",
    },
    {
      icon: "💉",
      name: "Medical Consumables",
      description:
        "Essential disposable medical supplies for everyday patient care.",
    },
  ];

  return (
    <section id="categories" className="bg-purple-50 py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-purple-700 font-semibold uppercase tracking-widest text-sm">
            Explore Our Products
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
            Browse by Categories
          </h2>

          <p className="text-gray-600 mt-4 leading-7">
            Explore our range of medical equipment, healthcare
            technology and essential hospital supplies.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <a
              href="/products"
              key={index}
              className="group bg-white rounded-2xl p-7 border border-purple-100 hover:bg-purple-700 hover:border-purple-700 hover:shadow-xl transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-xl bg-purple-100 flex items-center justify-center text-3xl group-hover:bg-white/20 transition">
                {category.icon}
              </div>

              <h3 className="text-lg font-bold text-gray-900 mt-6 group-hover:text-white transition">
                {category.name}
              </h3>

              <p className="text-gray-600 text-sm leading-6 mt-3 group-hover:text-purple-100 transition">
                {category.description}
              </p>

              <div className="mt-5 text-purple-700 font-semibold text-sm group-hover:text-white transition">
                Explore Products →
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
