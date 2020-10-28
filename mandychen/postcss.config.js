const tailwindcss = require('tailwindcss');
module.exports = {
        plugins: [
        tailwindcss('./src/assets/js/global/tailwind.js'),
        require('autoprefixer')
    ],
};
