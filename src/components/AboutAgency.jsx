import { motion } from "framer-motion";
import { fadeUp } from "../animations/fadeVariants";

export default function AboutAgency() {
  return (
    <section
      id="about"
      className="bg-[#c684a0] py-28 relative"
    >
      {/* top white strip */}
      <div className="absolute inset-x-0 top-0 h-32 bg-white" />

      <div className="relative max-w-5xl mx-auto px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="bg-white p-12 text-center"
        >
          <h2 className="text-3xl font-montserrat mb-6">
            About Agency
          </h2>

          <p className="text-sm leading-relaxed text-gray-700 mb-8">
            Adipiscing bibendum est ultricies integer quis auctor elit.
            Eget nunc scelerisque viverra mauris in. Volutpat est velit
            egestas dui id. Viverra suspendisse potenti nullam ac tortor
            vitae purus faucibus ornare.
          </p>

          <img
            src="https://images01.nicepagecdn.com/c461c07a441a5d220e8feb1a/06e24380efd65a358308e889/trt.jpg"
            alt="About agency"
            className="w-full mb-4"
          />

          <p className="text-xs">
            Image from{" "}
            <a
              href="https://www.freepik.com/photos/woman"
              target="_blank"
              rel="noreferrer"
              className="underline"
            >
              Freepik
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
