import { createRoot } from 'react-dom/client'
import '../styles/index.css'
import About from '../pages/About'
import { useBoot } from '../components/Ornaments'
function App() { useBoot(); return <About /> }
createRoot(document.getElementById('root')!).render(<App />)
