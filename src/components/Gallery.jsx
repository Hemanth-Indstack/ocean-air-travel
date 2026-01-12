import { useState } from "react";
import { motion } from "framer-motion";
import { fadeUp } from "../animations/fadeVariants";

const images = [
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=900&q=80",
];

export default function Gallery() {
  const [active, setActive] = useState(null);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {images.map((img, index) => (
            <motion.div
              key={index}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              onClick={() => setActive(img)}
              className="cursor-pointer"
            >
              {/* IMAGE */}
              <div
                className="h-[420px] bg-cover bg-center rounded-lg"
                style={{ backgroundImage: `url(${img})` }}
              />

              {/* TEXT */}
              <h3 className="mt-4 text-lg font-montserrat">
                Adventure
              </h3>
              <p className="text-sm text-gray-600">
                Sample text. Click to select the text box.
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* LIGHTBOX */}
      {active && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center"
          onClick={() => setActive(null)}
        >
          <img
            src={active}
            alt="Preview"
            className="max-w-[90%] max-h-[90%]"
          />
        </div>
      )}
    </section>
  );
}
