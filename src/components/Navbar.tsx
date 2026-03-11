import { Link } from "react-router-dom"
import { motion } from "framer-motion"

const MotionLink = motion(Link)

const Navbar = () => {
  const navLinks = ["Home", "Projects", "Skills", "Contact"]

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      style={{
        position: "fixed",
        top: 0,
        width: "100%",
        padding: "14px 40px",
        backdropFilter: "blur(8px)",
        background: "rgba(0,0,0,0.2)",
        borderBottom: "1px solid rgba(255,255,255,0.1)",
        zIndex: 1000,
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr auto 1fr",
          alignItems: "center",
        }}
      >
        {/* Logo */}
        <h2
          style={{
            fontSize: "18px",
            fontWeight: 600,
            color: "white",
          }}
        >
          Andres.dev
        </h2>

        {/* Menu centrado */}
        <div
          style={{
            display: "flex",
            gap: "30px",
            justifyContent: "center",
          }}
        >
          {navLinks.map((link) => (
            <MotionLink
              key={link}
              to={link === "Projects" ? "/projects" : `/#${link.toLowerCase()}`}
              whileHover={{
                scale: 1.08,
                color: "#ffffff"
              }}
              transition={{
                type: "spring",
                stiffness: 200,
                damping: 15
              }}
              style={{
                textDecoration: "none",
                color: "rgba(255,255,255,0.8)",
                fontSize: "14px",
                cursor: "pointer"
              }}
            >
              {link}
            </MotionLink>
          ))}
        </div>

        {/* espacio vacío para balancear */}
        <div></div>
      </div>
    </motion.nav>
  )
}

export default Navbar