import { motion } from "framer-motion";
import { staggerContainer, fadeItem } from "../animations/fadeVariants";

export default function Destinations() {
  // Inner stagger for card content
  const staggerFast = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.18,
      },
    },
  };

  const destinations = [
    {
      name: "Bora Bora",
      img: "https://www.savoredjourneys.com/wp-content/uploads/2014/09/bora-bora-beach.jpg",
    },
    {
      name: "Malaysia",
      img: "https://www.thewanders.eu/wp-content/uploads/2020/11/Batu-Caves.jpg",
    },
    {
      name: "New Caledonia",
      img: "https://tse3.mm.bing.net/th/id/OIP.ALx8ofNNeqMIWx1OqEE1jwHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
    },
    {
      name: "Indonesia",
      img: "https://tse3.mm.bing.net/th/id/OIP.IgjPUNoA0iZqk60pKZhI4wHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",
    },
  ];

  return (
    <section id="destinations" className="bg-[#65cde7] py-28 text-center">
      <div className="max-w-6xl mx-auto px-6">
        {/* TITLE */}
        <motion.h2
          variants={fadeItem}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-120px" }}
          className="text-3xl font-montserrat text-white mb-6"
        >
          Destinations to Inspire Adventure
        </motion.h2>

        {/* DESCRIPTION */}
        <motion.p
          variants={fadeItem}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-120px" }}
          className="max-w-3xl mx-auto text-sm text-white/90 mb-16"
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
          Imperdiet sed euismod nisi porta lorem mollis aliquam.
        </motion.p>

        {/* CARDS (ONE animation controller only) */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-120px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10"
        >
          {destinations.map((item, i) => (
            <motion.div
              key={i}
              variants={fadeItem}
              className="bg-white rounded-[20px] pt-10 px-6 pb-8 border-t-8 border-[#e7c3d1]"
            >
              {/* INNER STAGGER */}
              <motion.div variants={staggerFast}>
                {/* IMAGE */}
                <motion.div
                  variants={fadeItem}
                  className="w-40 h-40 mx-auto rounded-full bg-cover bg-center mb-6"
                  style={{ backgroundImage: `url(${item.img})` }}
                />

                {/* TITLE */}
                <motion.h4
                  variants={fadeItem}
                  className="font-montserrat mb-3"
                >
                  {item.name}
                </motion.h4>

                {/* TEXT */}
                <motion.p
                  variants={fadeItem}
                  className="text-sm text-gray-600 mb-4"
                >
                  Sample text. Click to select the text box. Click again or
                  double click to start editing the text. Excepteur sint
                  occaecat cupidatat non proident.
                </motion.p>

                {/* LINK */}
                <motion.a
                  variants={fadeItem}
                  href="#"
                  className="text-sm underline underline-offset-4"
                >
                  more
                </motion.a>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
