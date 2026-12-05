import { createRoot } from 'react-dom/client'
import '../styles/index.css'
import Post from '../pages/Post'
import { useBoot } from '../components/Ornaments'
const slug = document.getElementById('root')!.dataset.slug!
function App() { useBoot(); return <Post slug={slug} /> }
createRoot(document.getElementById('root')!).render(<App />)
