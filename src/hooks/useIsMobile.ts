import { useEffect, useState } from "react"

// Devuelve true cuando el ancho de la ventana es menor que `breakpoint`
// y se actualiza al cambiar el tamaño o girar el dispositivo.
export default function useIsMobile(breakpoint = 900) {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== "undefined" && window.innerWidth < breakpoint
  )

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < breakpoint)
    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [breakpoint])

  return isMobile
}
