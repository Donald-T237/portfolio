import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import homeimg from "../assets/homeimg.jpeg"

function Home() {
  return (
    <div
      className="min-h-screen flex items-center justify-center text-center relative bg-cover bg-center"
      style={{ backgroundImage: `url(${homeimg})` }}
    >

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* CONTENU */}
      <motion.div
        className="relative z-10 flex flex-col items-center justify-center text-white"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >

        <motion.h1
          className="text-5xl md:text-6xl font-bold"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Je construis des <span className="text-blue-400">solutions logiciel </span>
        </motion.h1>

        <motion.p
          className="text-gray-300 mt-6 max-w-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Développeur full stack spécialisé en React et Laravel.
        </motion.p>

        <motion.div
        whileHover={{ scale: 1.15 }}
          transition={{ duration: 0.3 }}
          className="flex gap-4 mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          
        >
          <Link
            to="/projects"
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-full transition"
          >
            Voir mes projets
          </Link>
          </motion.div>


<motion.div
        whileHover={{ scale: 1.15 }}
          transition={{ duration: 0.3 }}
          className="flex gap-4 mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
         
        >
          <Link
            to="/contact"
            className="px-6 py-3 border border-gray-400 hover:border-white rounded-full transition"
          >
            Contact
          </Link>
        </motion.div>

      </motion.div>

    </div>
  )
}


export default Home