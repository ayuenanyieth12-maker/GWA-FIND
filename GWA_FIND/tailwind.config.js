/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./Views/**/*.cshtml",
        "./wwwroot/js/**/*.js"
    ],
    theme: {
        extend: {
            colors: {
                navy: '#0B132B',
                blue: '#3A86FF',
                orange: '#FF9F1C',
                'light-gray': '#F5F7FA',
            }
        },
    },
    plugins: [],
}