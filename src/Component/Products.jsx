
import React from "react";
import Applayout from "../Layout/Applayout";

import anesthesiaMachine from "../assets/AM832 Anesthesia machine.jpeg";
import mriAnesthesiaMachine from "../assets/AM852 MRI Anesthesia machine.jpeg";
import transferTrolley from "../assets/B2 ABS Luxurious Lifting Flat Bed (Transfer Trolley).jpeg";
import bubbleCPAP from "../assets/Bubble CPAP.jpeg";
import operatingTable from "../assets/Ch-T400 electric operating table (three function four function).jpeg";
import colorDoppler from "../assets/Color dipper image.jpeg";
import patientMonitor from "../assets/Portable patient monitor PM10A.jpeg";
import syringePump from "../assets/Syringe pump.jpeg";
import operatinglamp from "../assets/Operating lamp 2.jpeg";
import videoLaryngoscope from "../assets/Video laryngoscope display host.jpeg";
import wirelessNurseCall from "../assets/Wireless Nurse call system.jpeg";
import ECGU90 from "../assets/ECG U90.jpeg";

const products = [
  {
    name: "AM832 Anesthesia Machine",
    category: "Anesthesia Equipment",
    description:
      "An anesthesia delivery system designed to support the administration of anesthesia during surgical procedures.",
    image: anesthesiaMachine,
  },
  {
    name: "AM852 MRI Anesthesia Machine",
    category: "Anesthesia Equipment",
    description:
      "An MRI-compatible anesthesia machine designed to support anesthesia delivery during magnetic resonance imaging procedures.",
    image: mriAnesthesiaMachine,
  },
  {
    name: "ABS Luxurious Lifting Flat Bed (Transfer Trolley)",
    category: "Hospital Furniture",
    description:
      "A patient transfer trolley designed to support patient movement and transfers within healthcare facilities.",
    image: transferTrolley,
  },
  {
    name: "Bubble CPAP Machine",
    category: "Respiratory Care Equipment",
    description:
      "A respiratory support device used to provide continuous positive airway pressure, particularly in neonatal care.",
    image: bubbleCPAP,
  },
  {
    name: "CH-T400 Electric Operating Table",
    category: "Surgical Equipment",
    description:
      "An electrically adjustable operating table designed to support patient positioning during surgical procedures.",
    image: operatingTable,
  },
  {
    name: "Color Doppler Ultrasound Machine",
    category: "Medical Imaging",
    description:
      "An ultrasound imaging system with Doppler capabilities for evaluating blood flow and supporting diagnostic examinations.",
    image: colorDoppler,
  },
  {
    name: "Portable Patient Monitor PM10A",
    category: "Patient Monitoring",
    description:
      "A portable patient monitoring device designed to help healthcare professionals monitor vital signs.",
    image: patientMonitor,
  },
  {
    name: "Syringe Pump",
    category: "Infusion Equipment",
    description:
      "A medical infusion device designed to deliver controlled amounts of medication or fluids through a syringe.",
    image: syringePump,
  },
  {
    name: "operating lamp",
    category: "Diagnostic Equipment",
    description:
      "A medical device designed to help healthcare professionals locate veins during venous access procedures.",
    image: operatinglamp,
  },
  {
    name: "Video Laryngoscope",
    category: "Airway Management Equipment",
    description:
      "An airway management device with a video display designed to assist clinicians during endotracheal intubation.",
    image: videoLaryngoscope,
  },
  {
    name: "Wireless Nurse Call System",
    category: "Hospital Communication Systems",
    description:
      "A wireless hospital communication system that allows patients to alert nurses and healthcare staff when assistance is needed.",
    image: wirelessNurseCall,
  },
 {
  name: "ECG U90",
  category: "Diagnostic Equipment",
  description:
    "A compact electrocardiograph (ECG) machine designed to record and display the heart's electrical activity for cardiac assessment and diagnosis.",
  image: ECGU90,
},
];

export default function Products() {
  const whatsappNumber = "2348161924676";

  const handleEnquiry = (productName) => {
    const message = `Hello JOMED Technologies, I would like to make an enquiry about your ${productName}. Please provide more information and pricing.`;

    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <Applayout
      id="products"
      className="bg-white py-20 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-6 py-6">

        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-purple-700 font-semibold uppercase tracking-widest text-sm">
            Our Products
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
            Quality Medical Equipment
          </h2>

          <p className="text-gray-600 mt-4 leading-7">
            Discover our range of medical equipment and healthcare
            solutions designed to support hospitals, clinics and
            healthcare professionals.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.name}
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group"
            >
              {/* Product Image */}
              <div className="h-60 bg-purple-50 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="w-full h-full object-contain p-3 group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Product Details */}
              <div className="p-6">
                <span className="inline-block bg-purple-100 text-purple-700 text-xs font-semibold px-3 py-1 rounded-full">
                  {product.category}
                </span>

                <h3 className="text-xl font-bold text-gray-900 mt-4">
                  {product.name}
                </h3>

                <p className="text-gray-600 text-sm leading-6 mt-3">
                  {product.description}
                </p>

                <button
                  onClick={() => handleEnquiry(product.name)}
                  className="mt-6 w-full bg-purple-700 text-white py-3 rounded-lg font-semibold hover:bg-purple-800 transition duration-300"
                >
                  Enquire on WhatsApp
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Request Catalogue */}
        <div className="text-center mt-12">
          <button
            onClick={() =>
              handleEnquiry("your full medical equipment catalogue")
            }
            className="border-2 border-purple-700 text-purple-700 px-8 py-3 rounded-lg font-semibold hover:bg-purple-700 hover:text-white transition duration-300"
          >
            Request Full Catalogue
          </button>
        </div>

      </div>
    </Applayout>
  );
}
