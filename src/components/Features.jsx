import { motion } from "framer-motion";
import {
  staggerContainer,
  fadeItem,
} from "../animations/fadeVariants";

export default function Features() {
  const items = [
    {
      title: "Travel",
      icon: (
        <svg
          viewBox="0 0 510 510"
          className="w-7 h-7"
          fill="white"
        >
          <path d="M451.483 120h-1.483v-60h-90v60h-27.968l-14.062-63.274C314.476 40.99 300.775 30 284.656 30h-59.312c-16.119 0-29.819 10.99-33.314 26.725L177.968 120H150V60H60v60h-1.483C26.25 120 0 146.25 0 178.517v242.967C0 453.75 26.25 480 58.517 480h392.967C483.75 480 510 453.75 510 421.483V178.517C510 146.25 483.75 120 451.483 120z" />
        </svg>
      ),
    },
    {
  title: "Benefits",
  icon: (
    <svg
      viewBox="0 0 512 512"
      className="w-7 h-7"
      fill="white"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M256 32c-61.75 0-112 50.25-112 112 0 61.75 50.25 112 112 112s112-50.25 112-112C368 82.25 317.75 32 256 32zm0 192c-44.11 0-80-35.89-80-80s35.89-80 80-80 80 35.89 80 80-35.89 80-80 80z"/>
      <path d="M256 288c-88.22 0-160 71.78-160 160h32c0-70.58 57.42-128 128-128s128 57.42 128 128h32c0-88.22-71.78-160-160-160z"/>
    </svg>
  ),
},
,
    {
      title: "About Us",
      icon: (
        <svg
          viewBox="0 0 512 512"
          className="w-7 h-7"
          fill="white"
        >
          <path d="M256 0C114.615 0 0 114.615 0 256s114.615 256 256 256 256-114.615 256-256S397.385 0 256 0z" />
        </svg>
      ),
    },
    {
      title: "Awards",
      icon: (
        <svg
          viewBox="0 0 512 512"
          className="w-7 h-7"
          fill="white"
        >
          <path d="M256 0l73.39 148.71L512 170.91 384 294.18 414.78 512 256 421.82 97.22 512 128 294.18 0 170.91l182.61-22.2z" />
        </svg>
      ),
    },
  ];

  return (
    <section id="features" className="bg-[#87b8f3] py-24">
      <div className="max-w-6xl mx-auto px-6">
        {/* stagger container */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {items.map((item, index) => (
            <motion.div
              key={index}
              variants={fadeItem}
              className="bg-white border border-gray-200 rounded-[20px] px-8 py-10 text-center"
            >
              {/* ICON */}
              <motion.div
                variants={fadeItem}
                className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#3c75ca] flex items-center justify-center"
              >
                {item.icon}
              </motion.div>

              {/* TITLE */}
              <motion.h3
                variants={fadeItem}
                className="font-montserrat text-lg mb-4"
              >
                {item.title}
              </motion.h3>

              {/* TEXT (REAL NICEPAGE TEXT) */}
              <motion.p
                variants={fadeItem}
                className="text-sm text-gray-500 leading-relaxed"
              >
                Lorem ipsum dolor sit amet, consectetur adipiscing elit
                nullam nunc justo sagittis suscipit ultrices.
              </motion.p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
