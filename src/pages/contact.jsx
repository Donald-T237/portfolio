import { motion } from "framer-motion"
import imgcontact from "../assets/imgcontact.png"

function Contact() {
  return (
    <div className="min-h-screen bg-gray-950 text-white px-6 py-20"
    style={{ backgroundImage: `url(${imgcontact})` }}>

      <h1 className="text-4xl font-bold mb-12 text-center">
        Contactez-moi
      </h1>

      <div className="max-w-3xl mx-auto grid md:grid-cols-3 gap-6">

        {/* EMAIL */}
        <motion.div
          whileHover={{ scale: 1.25 }}
          className="bg-gray-900 p-6 rounded-xl border border-gray-800 text-center"
        >
          <h2 className="text-xl font-bold mb-2">📧 Email</h2>
          <p className="text-gray-400">teffodonald240@gmail.com</p>
        </motion.div>

        {/* TELEPHONE */}
        <motion.div
          whileHover={{ scale: 1.25 }}
          className="bg-gray-900 p-6 rounded-xl border border-gray-800 text-center"
        >
          <h2 className="text-xl font-bold mb-2">📱 Téléphone</h2>
          <p className="text-gray-400">+237 698 708 986</p>
        </motion.div>


        <motion.div
  whileHover={{ scale: 1.25 }}
  className="bg-gray-900 p-6 rounded-xl border border-gray-800 text-center"
>
  <h2 className="text-xl font-bold mb-2">💼 LinkedIn</h2>

  <a
    href="https://www.linkedin.com/in/donald-teffo-511aa3374"
    target="_blank"
    rel="noopener noreferrer"
    className="text-blue-400 hover:underline"
  >
    Donald Teffo
  </a>
</motion.div>

      </div>

    </div>
  )
}

export default Contact