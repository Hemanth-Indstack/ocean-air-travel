import { motion } from "framer-motion";
import { fadeUp } from "../animations/fadeVariants";

export default function Newsletter() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* ONE animation controller */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-16"
        >
          {/* LEFT: NEWSLETTER */}
          <motion.div variants={fadeUp}>
            <h4 className="text-xl font-montserrat mb-4">
              Sign up for the newsletter
            </h4>

            <p className="text-sm mb-6">
              Want to be the first to read our news? Subscribe to the
              newsletter to keep abreast of all events.
            </p>

            <form className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter a valid email address"
                className="border-b-2 border-gray-400 outline-none flex-1 py-2 bg-transparent"
                required
              />
              <button
                type="submit"
                className="bg-[#c684a0] text-white px-8 py-3 rounded-full hover:bg-black transition"
              >
                Submit
              </button>
            </form>

            {/* SOCIAL LINKS */}
            <div className="flex gap-6 mt-6 text-lg">
              <a href="#" aria-label="Facebook" className="hover:text-[#c684a0] transition">
                Facebook
              </a>
              <a href="#" aria-label="Twitter" className="hover:text-[#c684a0] transition">
                Twitter
              </a>
              <a href="#" aria-label="Instagram" className="hover:text-[#c684a0] transition">
                Instagram
              </a>
            </div>
          </motion.div>

          {/* RIGHT: HOURS & LOCATION */}
          <motion.div variants={fadeUp} transition={{ delay: 0.15 }}>
            <h3 className="text-xl font-montserrat mb-4">
              Hours &amp; Location
            </h3>

            <p className="mb-4 text-sm leading-relaxed">
              14 E 12th St,<br />
              New York, NY 10007<br />
              (123) 456-2253
            </p>

            <p className="text-sm leading-relaxed">
              Monday – Sunday<br />
              7:00am – 8:00pm
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
