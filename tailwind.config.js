// /** @type {import('tailwindcss').Config} */
// export default {
//   content: [
//     "./index.html",
//     "./src/**/*.{js,ts,jsx,tsx}",
//   ],
//   theme: {
//     extend: {
//       colors: {
//         primary: '#3B82F6',
//         secondary: '#60A5FA',
//         accent: '#38BDF8',
//         dark: '#0F172A',
//         'bg-light': '#F8FAFC',
//       },
//       fontFamily: {
//         sans: ['Inter', 'system-ui', 'sans-serif'],
//       },
//       animation: {
//         'float': 'float 6s ease-in-out infinite',
//          'brand-slide': 'brand-slide 30s linear infinite',
//       },
//       keyframes: {
//         float: {
//           '0%, 100%': { transform: 'translateY(0)' },
//           '50%': { transform: 'translateY(-12px)' },
//         },
//           'brand-slide': {
//           '0%': { transform: 'translateX(0)' },
//           '100%': { transform: 'translateX(-50%)' },
//         },
//       },
      
//       },
//       backgroundImage: {
//         'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
//         'hero-glow': 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(59, 130, 246, 0.25), transparent)',
//       },
//       boxShadow: {
//         'glow': '0 0 40px -10px rgba(59, 130, 246, 0.5)',
//         'glow-lg': '0 0 60px -15px rgba(59, 130, 246, 0.4)',
//       },
//     },
//   },
//   plugins: [],
// }


/** @type {import('tailwindcss').Config} */
// export default {
//   content: [
//     "./index.html",
//     "./src/**/*.{js,ts,jsx,tsx}",
//   ],
//   theme: {
//     extend: {
//       colors: {
//         primary: '#3B82F6',
//         secondary: '#60A5FA',
//         accent: '#38BDF8',
//         dark: '#0F172A',
//         'bg-light': '#F8FAFC',
//       },

//       fontFamily: {
//         sans: ['Inter', 'system-ui', 'sans-serif'],
//       },

//       animation: {
//         float: 'float 6s ease-in-out infinite',
//         'brand-slide': 'brand-slide 30s linear infinite',
//       },

//       keyframes: {
//         float: {
//           '0%, 100%': { transform: 'translateY(0)' },
//           '50%': { transform: 'translateY(-12px)' },
//         },

//         'brand-slide': {
//           '0%': { transform: 'translateX(0)' },
//           '100%': { transform: 'translateX(-50%)' },
//         },
//       },

//       backgroundImage: {
//         'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
//         'hero-glow':
//           'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(59, 130, 246, 0.25), transparent)',
//       },

//       boxShadow: {
//         glow: '0 0 40px -10px rgba(59, 130, 246, 0.5)',
//         'glow-lg': '0 0 60px -15px rgba(59, 130, 246, 0.4)',
//       },
//     },
//   },
//   plugins: [],
// };

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // primary: '#3B82F6',
        primary: '#3a81cd',
      
        secondary: '#60A5FA',
        accent: '#38BDF8',
        dark: '#0F172A',
        'bg-light': '#F8FAFC',
      },

      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },

      animation: {
        float: 'float 6s ease-in-out infinite',
        'brand-slide': 'brand-slide 30s linear infinite',

        // ✅ NEW BLOB ANIMATIONS
        // 'blob-slow': 'blob 10s ease-in-out infinite',
        // 'blob-slower': 'blob 5s ease-in-out infinite',
        // 'blob-reverse': 'blob 10s ease-in-out infinite reverse',
// 'blob-slow': 'blob 25s ease-in-out infinite',
// 'blob-slower': 'blob 35s ease-in-out infinite',
// 'blob-reverse': 'blob 30s ease-in-out infinite reverse',


  'blob-one': 'blobOne 28s ease-in-out infinite',
  'blob-two': 'blobTwo 32s ease-in-out infinite',
  'blob-three': 'blobThree 36s ease-in-out infinite',

      },

      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },

        'brand-slide': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },

        // ✅ NEW BLOB MOTION
        // blob: {
        //   '0%': {
        //     transform: 'translate(0px, 0px) scale(1)',
        //   },
        //   '33%': {
        //     transform: 'translate(60px, -100px) scale(1.1)',
        //   },
        //   '66%': {
        //     transform: 'translate(-40px, 80px) scale(0.95)',
        //   },
        //   '100%': {
        //     transform: 'translate(0px, 0px) scale(1)',
        //   },
        // },
//    blob: {
//   '0%': {
//     transform: 'translate(-10%, -10%) scale(1)',
//   },
//   '25%': {
//     transform: 'translate(30%, -20%) scale(1.15)',
//   },
//   '50%': {
//     transform: 'translate(20%, 30%) scale(0.9)',
//   },
//   '75%': {
//     transform: 'translate(-25%, 20%) scale(1.1)',
//   },
//   '100%': {
//     transform: 'translate(-10%, -10%) scale(1)',
//   },
// },

  blobOne: {
    '0%':   { transform: 'translate(0%, 0%) scale(1)' },
    '25%':  { transform: 'translate(60%, -40%) scale(1.2)' },
    '50%':  { transform: 'translate(-40%, 50%) scale(0.8)' },
    '75%':  { transform: 'translate(30%, 30%) scale(1.1)' },
    '100%': { transform: 'translate(0%, 0%) scale(1)' },
  },

  blobTwo: {
    '0%':   { transform: 'translate(0%, 0%) scale(1)' },
    '25%':  { transform: 'translate(-50%, 40%) scale(0.9)' },
    '50%':  { transform: 'translate(50%, -30%) scale(1.3)' },
    '75%':  { transform: 'translate(-20%, -40%) scale(1)' },
    '100%': { transform: 'translate(0%, 0%) scale(1)' },
  },

  blobThree: {
    '0%':   { transform: 'translate(0%, 0%) scale(1)' },
    '33%':  { transform: 'translate(40%, 60%) scale(1.2)' },
    '66%':  { transform: 'translate(-60%, -30%) scale(0.85)' },
    '100%': { transform: 'translate(0%, 0%) scale(1)' },
  },

      },

      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-glow':
          'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(59, 130, 246, 0.25), transparent)',
      },

      boxShadow: {
        glow: '0 0 40px -10px rgba(59, 130, 246, 0.5)',
        'glow-lg': '0 0 60px -15px rgba(59, 130, 246, 0.4)',
      },
    },
  },
  plugins: [],
};