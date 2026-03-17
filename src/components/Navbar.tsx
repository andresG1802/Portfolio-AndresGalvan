import { Link, useLocation } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { useState, useEffect } from "react"
import { FaBars, FaTimes } from "react-icons/fa"
import logo from "../assets/logo.png"

const MotionLink = motion(Link)

const Navbar = () => {
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }
    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const navLinks = [
    { name: "Home", path: "/#home" },
    { name: "Projects", path: "/projects" },
    { name: "Skills", path: "/skills" },
    { name: "Contact", path: "/contact" }
  ]

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      style={{
        position: "fixed",
        top: 0,
        width: "100%",
        padding: isMobile ? "12px 16px" : "14px 32px",
        backdropFilter: "blur(14px)",
        background: "rgba(15,15,15,0.6)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        zIndex: 1000
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}
      >
        {/* LOGO */}
        <Link
          to="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            textDecoration: "none"
          }}
        >
          <img
            src={logo}
            style={{
              width: isMobile ? "28px" : "34px",
              borderRadius: "8px"
            }}
          />

          <span
            style={{
              color: "white",
              fontWeight: 700,
              fontSize: isMobile ? "15px" : "17px"
            }}
          >
            Andres.dev
          </span>
        </Link>

        {/* DESKTOP MENU */}
        {!isMobile && (
          <div style={{ display: "flex", gap: "28px" }}>
            {navLinks.map((link) => (
              <MotionLink
                key={link.name}
                to={link.path}
                whileHover={{ y: -2 }}
                style={{
                  position: "relative",
                  color: "rgba(255,255,255,0.75)",
                  textDecoration: "none",
                  fontSize: "14px",
                  fontWeight: 500,
                  padding: "6px 4px"
                }}
              >
                {link.name}

                {/* underline animado */}
                <motion.span
                  layoutId="underline"
                  style={{
                    position: "absolute",
                    bottom: -4,
                    left: 0,
                    height: "2px",
                    width: "100%",
                    background: "white",
                    opacity: location.pathname === link.path ? 1 : 0
                  }}
                />
              </MotionLink>
            ))}
          </div>
        )}

        {/* MOBILE BUTTON */}
        {isMobile && (
          <div
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              color: "white",
              fontSize: "20px",
              cursor: "pointer",
              padding: "10px",
              marginRight: "8px", // 👈 separación del borde
              borderRadius: "10px",
              background: "rgba(255,255,255,0.05)"
            }}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </div>
        )}
      </div>

      {/* MOBILE MENU FULLSCREEN */}
      <AnimatePresence>
        {menuOpen && isMobile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              height: "100vh",
              background: "rgba(10,10,10,0.95)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              gap: "30px",
              zIndex: 999
            }}
          >
            {navLinks.map((link) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Link
                  to={link.path}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    color: "white",
                    textDecoration: "none",
                    fontSize: "24px",
                    fontWeight: 600
                  }}
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

export default Navbar