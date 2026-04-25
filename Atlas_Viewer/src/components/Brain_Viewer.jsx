import { useRef, Suspense } from "react"
import { Canvas } from "@react-three/fiber"
import { useGLTF, OrbitControls } from "@react-three/drei"

useGLTF.preload('${import.meta.env.BASE_URL}models/human-brain.glb')

function Brain() {
    const { scene } = useGLTF('${import.meta.env.BASE_URL}models/human-brain.glb')
    const ref = useRef()
    
    return (
        <primitive 
            ref={ref}
            object={scene}
            scale={1.5}
            position={[0,0,0]}
        />
    )
}

export default function BrainViewer() {
    return (
        <div style={{ width:"100%", height:"500px"}}>
            <Canvas camera={{position: [0,0,5], fov:50}}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 10, 5]} intensity={1} />
                <Suspense fallback={null}>
                    <Brain />
                </Suspense>
                <OrbitControls enableZoom={true} enablePan={false} />
            </Canvas>
        </div>
    )
}

