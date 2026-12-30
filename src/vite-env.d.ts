/// <reference types="vite/client" />

// vite-imagetools: `file.webp?w=400&format=webp` resolves to the URL of the resized file
declare module '*&format=webp' {
  const src: string;
  export default src;
}
declare module '*?format=webp' {
  const src: string;
  export default src;
}
