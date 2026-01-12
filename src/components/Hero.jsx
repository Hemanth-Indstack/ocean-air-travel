import { motion } from "framer-motion";
import { fadeUp } from "../animations/fadeVariants";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-center bg-cover"
      style={{
        backgroundImage:
          "url(https://wallpaperaccess.com/full/488401.jpg)",
      }}
    >
      <div className="w-full">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="
              bg-transparent
              text-white
              rounded-[20px]
              px-10 py-12
              max-w-[500px]
              text-left
              md:text-left
              sm:text-center
            "
          >
            <h1 className="text-3xl leading-tight font-montserrat text-[#0c6581] mb-5">
              Traveling is a unique life experience
            </h1>

            <p className="text-[15px] leading-relaxed mb-5 text-[#052706]">
              Whether you wish to fly over deserts or ruined cities, we offer
              unique once-in-a-lifetime hot air balloon adventure travel
              experiences.
            </p>

            <p className="text-xs mb-5">
              
              <a
                href="https://eurekatravelturkey.com/wp-content/uploads/2021/12/eureka-travel-turkey-cappadocia-hot-air-balloon-flight.png"
                target="_blank"
                rel="noreferrer"
                className="border-b border-[#a3ea16] text-[#4fc051]"
              >
               
              </a>
            </p>

            <a
              href="#features"
              className="
                inline-block
                border-2 border-[#5ea4e0]
                text-[#011901]
                px-9 py-3
                rounded-full
                text-sm
                hover:bg-[#4861dc]
                hover:text-white
                transition
              "
            >
              Learn more
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
