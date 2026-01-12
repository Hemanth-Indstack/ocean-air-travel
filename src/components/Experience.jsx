import { motion } from "framer-motion";
import { staggerContainer, fadeItem } from "../animations/fadeVariants";

export default function Experience() {
  // rotation animation defined LOCALLY (safe)
  const rotateFadeItem = {
    hidden: {
      opacity: 0,
      y: 40,
      rotate: -10,
    },
    show: {
      opacity: 1,
      y: 0,
      rotate: 0,
      transition: {
        duration: 1.2,
        ease: "easeOut",
      },
    },
  };

  const images = [
    "https://tse3.mm.bing.net/th/id/OIP.RNCQyNWNTaFBeT0yK7wH_gHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
    "https://tse2.mm.bing.net/th/id/OIP.BpgKijl_h8_IUiqgbvjRVAHaHa?w=640&h=640&rs=1&pid=ImgDetMain&o=7&rm=3",
    "https://media.istockphoto.com/id/522132299/photo/beautiful-hot-air-balloon-against-a-deep-blue-sky.jpg?b=1&s=170667a&w=0&k=20&c=Qzp8R8bJH10RpatBuZY1en84NNpkkyElUzqfo4kmyqQ=",
  ];

  return (
    <section id="experience" className="bg-black py-28 text-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Heading */}
        <motion.h6
          variants={fadeItem}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="uppercase tracking-widest text-xs mb-16"
        >
          Project Experience
        </motion.h6>

        {/* Circular images */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-center gap-14 mb-16"
        >
          {images.map((src, index) => (
            <motion.div
              key={index}
              variants={rotateFadeItem}
              className="w-[220px] h-[220px] rounded-full bg-center bg-cover"
              style={{ backgroundImage: `url(${src})` }}
            />
          ))}
        </motion.div>

        {/* Main text */}
        <motion.h3
          variants={fadeItem}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-lg leading-relaxed mb-6"
        >
          In pellentesque massa placerat duis ultricies. Mattis molestie a
          iaculis at. Lorem ipsum dolor sit amet consectetur. Et ligula
          ullamcorper malesuada proin libero nunc consequat interdum
          varius orci nulla.
        </motion.h3>

        {/* Credit */}
       

        {/* Button */}
        <motion.a
          variants={fadeItem}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          href="#"
          className="inline-block border-2 border-white px-10 py-3 rounded-full hover:bg-white hover:text-black transition"
        >
          learn more
        </motion.a>
      </div>
    </section>
  );
}
