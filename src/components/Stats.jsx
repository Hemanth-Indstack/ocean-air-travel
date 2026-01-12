import { motion } from "framer-motion";
import { fadeUp } from "../animations/fadeVariants";

export default function Stats() {
  const stats = ["50%", "16%", "20%", "13%"];

  return (
    <section
      className="relative bg-cover bg-center py-28"
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80)",
      }}
    >
      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/45" />

      <div className="relative max-w-6xl mx-auto px-6 text-center text-white">
        {/* ONE animation controller */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* TITLE */}
          <motion.h2
            variants={fadeUp}
            className="text-3xl font-montserrat mb-4"
          >
            We are the best travel agency to improve your deals
          </motion.h2>

          {/* SUBTITLE */}
          <motion.h4
            variants={fadeUp}
            transition={{ delay: 0.15 }}
            className="text-lg text-[#c684a0] mb-14"
          >
            We work directly for our clients and put client’s interests first.
          </motion.h4>

          {/* STATS GRID (FIXED) */}
          <motion.div
            variants={{
              hidden: {},          // ✅ REQUIRED
              show: {
                transition: {
                  staggerChildren: 0.25,
                },
              },
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {stats.map((value, index) => (
              <motion.div
                key={index}
                variants={fadeUp}
                className="bg-[#c684a0]/70 rounded-[20px] p-8"
              >
                <h3 className="text-4xl font-bold mb-3">
                  {value}
                </h3>
                <p className="text-sm text-white/90">
                  Sample text. Click to select the text box.
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* CREDIT */}
          <motion.p
            variants={fadeUp}
            transition={{ delay: 0.3 }}
            className="text-xs mt-10"
          >
            Image from{" "}
            <a
              href="https://unsplash.com/"
              target="_blank"
              rel="noreferrer"
              className="underline"
            >
              Unsplash
            </a>
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
