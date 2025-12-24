/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./views/**/*.ejs", // Yeh line zarur add karein
    // Agar future mein aap public folder mein koi HTML/JS use karein toh yeh bhi add kar sakte hain:
    // "./public/**/*.{html,js}", 
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}