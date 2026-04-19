import { motion } from "framer-motion"

import loisiapp from "../assets/loisiapp.jpeg"
import portfolioImg from "../assets/jpk_industry.jpeg"
import imgportfolio from "../assets/imgportfolio.jpeg"

function Projects() {
  return (
    <div className="py-20">

      <h1 className="text-4xl font-bold mb-10">Mes projets</h1>

      <div className="grid md:grid-cols-2 gap-6">

        {/* PROJET 1 */}
        <motion.div
          whileHover={{ scale: 1.15 }}
          transition={{ duration: 0.3 }}
          className="h-64 rounded-xl bg-cover bg-center flex items-end p-4 border border-gray-800 overflow-hidden"
          style={{ backgroundImage: `url(${loisiapp})` }}
        >
          <div className="bg-black/60 p-3 rounded w-full">
            <h2 className="text-xl font-bold">LoisiApp</h2>
            <p className="text-gray-300 text-sm">
              Réservation de salles de jeux
            </p>
          </div>
        </motion.div>

        {/* PROJET 2 */}
        <motion.div
          whileHover={{ scale: 1.15 }}
          transition={{ duration: 0.3 }}
          className="h-64 rounded-xl bg-cover bg-center flex items-end p-4 border border-gray-800 overflow-hidden"
          style={{ backgroundImage: `url(${portfolioImg})` }}
        >
          <div className="bg-black/60 p-3 rounded w-full">
            <h2 className="text-xl font-bold">jpk_industry</h2>
            <p className="text-gray-300 text-sm">
              Site d'entreprise de menuiserie métallique
            </p>
          </div>
        </motion.div>

        {/* PROJET 3 */}
        <motion.div
          whileHover={{ scale: 1.15 }}
          transition={{ duration: 0.3 }}
          className="h-64 rounded-xl bg-cover bg-center flex items-end p-4 border border-gray-800 overflow-hidden"
          style={{ backgroundImage: `url(${imgportfolio})` }}
        >
          <div className="bg-black/60 p-3 rounded w-full">
            <h2 className="text-xl font-bold">Mon portfolio</h2>
            <p className="text-gray-300 text-sm">
              Mon propre portfolio personnel
            </p>
          </div>
        </motion.div>

      </div>

    </div>
  )
}

export default Projects