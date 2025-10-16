import { createGlobalStyle } from 'styled-components'

export const GlobalStyle = createGlobalStyle`
  :root {
    --bg: #ffffff; /* light background */
    --surface: #f8fafc; /* slate-50 */
    --card: #ffffff; /* white card */
    --text: #0f172a; /* slate-900 */
    --muted: #6b7280; /* gray-500 */
    --primary: #2563eb; /* blue-600 */
    --primary-700: #1d4ed8; /* blue-700 */
    --accent: #06b6d4; /* cyan-500 */
    --success: #16a34a; /* green-600 */
    --warning: #d97706; /* amber-600 */
  }

  * { box-sizing: border-box; }
  html, body, #root { height: 100%; }
  body {
    margin: 0;
    background: radial-gradient(1200px 800px at 0% -20%, rgba(37,99,235,0.12), transparent 60%),
                radial-gradient(900px 600px at 110% 10%, rgba(6,182,212,0.10), transparent 50%),
                var(--surface);
    color: var(--text);
    font-family: Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, Apple Color Emoji, Segoe UI Emoji;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  a { color: inherit; text-decoration: none; }
  button { font-family: inherit; }
`


