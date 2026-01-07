/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#1E1E1E',
        'text-primary': '#E0E0E0',
        'text-secondary': '#A0A0A0',
        'accent': '#4EC9B0',
        'accent-keyword': '#569CD6',
        'border': '#333333',
        'code-bg': '#2D2D2D',
        'code-string': '#CE9178',
        // 기존 네온 컬러 유지 (호환성)
        'neon-blue': '#569CD6',
        'neon-cyan': '#4EC9B0',
        'neon-green': '#4EC9B0',
        'deep-gray': '#1E1E1E',
        'slate-dark': '#0f172a',
      },
      fontFamily: {
        'mono': ['JetBrains Mono', 'D2Coding', 'monospace'],
        'sans': ['Pretendard', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

