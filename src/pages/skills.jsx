import { motion } from "framer-motion"

import imgcompetence from "../assets/imgcompetence.png"

const skills = [
  { name: "HTML / CSS", level: 90 },
  { name: "JavaScript", level: 85 },
  { name: "React", level: 80 },
  { name: "Laravel", level: 75 },
  { name: "MySQL", level: 70 },
]

function Skills() {
  return (
    <div className="min-h-screen bg-gray-950 text-white px-6 py-20"
    style={{ backgroundImage: `url(${imgcompetence})` }}
    >

      <h1 className="text-4xl font-bold mb-10 text-center">
        Mes compétences
      </h1>

      <div className="max-w-2xl mx-auto space-y-6">

        {skills.map((skill, index) => (
          <div key={index}>

            {/* NOM */}
            <div className="flex justify-between mb-2">
              <span>{skill.name}</span>
              <span className="text-black-400">{skill.level}%</span>
            </div>

            {/* BARRE */}
            <div className="w-full h-3 bg-gray-800 rounded-full overflow-hidden">

              <motion.div
                className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                transition={{ duration: 1, delay: index * 0.2 }}
              />

            </div>

          </div>
        ))}

      </div>

    </div>
  )
}

export default Skills