import { createRoot } from 'react-dom/client'
import '../styles/index.css'
import Blog from '../pages/Blog'
import { useBoot } from '../components/Ornaments'
function App() { useBoot(); return <Blog /> }
createRoot(document.getElementById('root')!).render(<App />)
