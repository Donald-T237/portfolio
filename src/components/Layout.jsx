import { Link, useLocation } from "react-router-dom"
import { motion } from "framer-motion"

function Layout({ children }) {
  const location = useLocation()

  const links = [
    { name: "Accueil", path: "/" },
    { name: "About", path: "/about" },
    { name: "Projects", path: "/projects" },
    { name: "Skills", path: "/skills" },
    { name: "Contact", path: "/contact" },
  ]

  return (
    <div className="min-h-screen bg-gray-950 text-white">

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full flex justify-between items-center px-8 py-4 bg-gray-900/70 backdrop-blur-xl border-b border-gray-800 z-50">

        {/* LOGO */}
        <motion.h1
          whileHover={{ scale: 1.1 }}
          className="text-xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent"
        >
          Donald.dev
        </motion.h1>

        {/* LINKS */}
        <div className="flex gap-8 text-sm relative">

          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="relative group"
            >
              <span
                className={`transition ${
                  location.pathname === link.path
                    ? "text-blue-400"
                    : "text-purple-300 group-hover:text-white"
                }`}
              >
                {link.name}
              </span>

              {/* underline animé */}
              {location.pathname === link.path && (
                <motion.div
                  layoutId="underline"
                  className="absolute left-0 -bottom-1 h-[2px] w-full bg-blue-500"
                />
              )}
            </Link>
          ))}

        </div>

      </nav>

      {/* CONTENU */}
      <main className="pt-24 px-6">
        {children}
      </main>

<footer className="mt-20 border-t border-gray-800 py-6 text-center text-gray-400 text-sm">

  <p>© {new Date().getFullYear()} Donald Teffo. Tous droits réservés.</p>

  <div className="flex justify-center gap-6 mt-3">

    <a
      href="https://www.linkedin.com/in/donald-teffo-511aa3374"
      target="_blank"
      className="hover:text-white transition"
    >
      LinkedIn
    </a>

    <a
      href="#"
      className="hover:text-white transition"
    >
      GitHub
    </a>

  </div>

</footer>

    </div>
    
  )
}

export default Layout