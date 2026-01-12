import { motion } from "framer-motion";
import { fadeUp } from "../animations/fadeVariants";

export default function PromoSplit() {
  return (
    <section
      className="relative bg-cover bg-center"
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80)",
        minHeight: "420px",
      }}
    >
      {/* NICEPAGE-LIKE OVERLAY (LIGHT, NOT GRAY) */}
      <div className="absolute inset-0 bg-black/30" />

      <div className="relative max-w-6xl mx-auto px-6 py-28">
        {/* ONE animation controller */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-20 items-start"
        >
          {/* LEFT HEADING */}
          <motion.h2
            variants={fadeUp}
            className="text-3xl md:text-4xl text-white font-montserrat text-right md:text-left"
          >
            The Air Smells Ocean
          </motion.h2>

          {/* RIGHT PARAGRAPH */}
          <motion.p
            variants={fadeUp}
            transition={{ delay: 0.25 }}
            className="text-sm text-white/90 leading-relaxed"
          >
            Whether you call it nature travel, sustainable travel or responsible
            ecotourism, there’s something incredibly potent, powerful, and
            cleansing about getting away from the hustle and bustle of the city.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
