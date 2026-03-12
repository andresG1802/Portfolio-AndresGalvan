import { Link, useLocation } from "react-router-dom"
import { motion } from "framer-motion"
import logo from "../assets/logo.png"
const MotionLink = motion(Link)

const Navbar = () => {
  const location = useLocation()
  const navLinks = ["Home", "Projects", "Skills", "Contact"]

  return (
    <motion.nav
      key={location.pathname}
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      style={{
        position: "fixed",
        top: 0,
        width: "100%",
        padding: "16px 40px",
        backdropFilter: "blur(12px)",
        background: "rgba(39, 40, 41, 0.55)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        zIndex: 1000,
        fontFamily: "Inter, system-ui, sans-serif"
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
        <motion.div
          whileHover={{ scale: 1.05 }}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            cursor: "pointer"
          }}
        >
          <img
            src={logo}
            alt="logo"
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "8px",
              objectFit: "cover"
            }}
          />

          <span
            style={{
              fontSize: "18px",
              fontWeight: 700,
              letterSpacing: "0.6px",
              color: "white"
            }}
          >
            Andres.dev
          </span>
        </motion.div>

        {/* Menu */}
        <div
          style={{
            display: "flex",
            gap: "34px",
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
                stiffness: 260,
                damping: 18
              }}
              style={{
                textDecoration: "none",
                color: "rgba(255,255,255,0.75)",
                fontSize: "13px",
                fontWeight: 500,
                letterSpacing: "1px",
                textTransform: "uppercase",
                position: "relative",
                transition: "all 0.25s ease"
              }}
            >
              {link}

              {/* underline animado */}
              <span
                style={{
                  position: "absolute",
                  bottom: "-6px",
                  left: "50%",
                  width: "0%",
                  height: "2px",
                  background: "white",
                  transition: "all 0.3s ease",
                  transform: "translateX(-50%)"
                }}
                className="nav-underline"
              />
            </MotionLink>
          ))}
        </div>

        <div></div>
      </div>
    </motion.nav>
  )
}

export default Navbar