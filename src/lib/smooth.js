/* Holds the single Lenis smooth-scroll instance so any component can pause it
   (e.g. while the mobile menu is open) without prop-drilling. */
let instance = null

export const setLenis = (lenis) => {
  instance = lenis
}

export const getLenis = () => instance
