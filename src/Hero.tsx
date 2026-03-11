import React from "react"
import dragon from "./assets/264-2640846_pixel-art-dragon-gif.png"

const Hero: React.FC = () => {
  return (
    <section
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "80px",
        textAlign: "center"
      }}
    >
      <h1>Hola, soy Andres 👋</h1>

      <p>Software Engineer | AI | Backend</p>

      <img
        src={dragon}
        alt="Baby Dragon"
        style={{
          width: "250px",
          marginTop: "30px"
        }}
      />
    </section>
  )
}

export default Hero