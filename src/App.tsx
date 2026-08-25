import './App.css'
import { Canvas } from '@react-three/fiber'
// import { createRoot } from 'react-dom/client'
import { Hello } from './components/Hello'

function App() {

  return (
    <div id="canvas-container">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <ambientLight intensity={0.6} />
        <Hello />
      </Canvas>
    </div>
  )
}

// createRoot(document.getElementById('canvas-container') as HTMLElement).render(<App />)

export default App
