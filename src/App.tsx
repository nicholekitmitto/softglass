import './App.css'
import { Canvas } from '@react-three/fiber'
// import { createRoot } from 'react-dom/client'
import { Hello } from './components/Hello'
import { Environment } from '@react-three/drei'
import { Flower } from './components/Flower'

function App() {

  return (
    <div id="canvas-container">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} />
        <directionalLight position={[-4, 2, -2]} intensity={0.35} color="#ffb4d9" />
        {/* <directionalLight intensity={2} position={[0, 2, 3]}/> */}
        <Flower position={[-2.2, 1.1, -1.2]} scale={1.2} />
        <Flower position={[2.4, -0.6, -1.4]} color="#ff8fab" scale={0.9} />
        <Hello />
        <Environment preset="sunset" />
      </Canvas>
    </div>
  )
}

// createRoot(document.getElementById('canvas-container') as HTMLElement).render(<App />)

export default App
