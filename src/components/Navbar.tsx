import { Link, useLocation } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { FaBars, FaTimes } from "react-icons/fa"
import logo from "../assets/logo.png"

const MotionLink = motion(Link)

const Navbar = () => {
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = [
    { name: "Home", path: "/#home" },
    { name: "Projects", path: "/projects" },
    { name: "Skills", path: "/#skills" },
    { name: "Contact", path: "/#contact" }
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
        padding: "14px 24px",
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
            gap: "10px",
            textDecoration: "none"
          }}
        >
          <img
            src={logo}
            style={{
              width: "34px",
              borderRadius: "8px"
            }}
          />

          <span
            style={{
              color: "white",
              fontWeight: 700,
              fontSize: "17px"
            }}
          >
            Andres.dev
          </span>
        </Link>

        {/* DESKTOP MENU */}

        <div className="desktopMenu">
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

        {/* MOBILE BUTTON */}

        <div
          className="mobileButton"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            color: "white",
            fontSize: "20px",
            cursor: "pointer",
            display: "none"
          }}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>

      {/* MOBILE MENU */}

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            style={{
              marginTop: "20px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "22px"
            }}
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                style={{
                  color: "white",
                  textDecoration: "none",
                  fontSize: "18px"
                }}
              >
                {link.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>
        {`
        .desktopMenu{
          display:flex;
          gap:32px;
        }

        @media (max-width:768px){

          .desktopMenu{
            display:none;
          }

          .mobileButton{
            display:block !important;
          }

        }
        `}
      </style>
    </motion.nav>
  )
}

export default Navbar