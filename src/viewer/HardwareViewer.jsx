import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, OrbitControls, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

const metalPalette = {
  stainless: { color: '#c9ced2', metalness: 0.88, roughness: 0.24 },
  black: { color: '#1f2327', metalness: 0.78, roughness: 0.31 },
  zinc: { color: '#bfc7cf', metalness: 0.74, roughness: 0.34 },
  brass: { color: '#d5a33b', metalness: 0.82, roughness: 0.28 },
  nickel: { color: '#b8bcc1', metalness: 0.78, roughness: 0.38 },
}

function Metal({ materialId, tone = 0, roughness }) {
  const preset = metalPalette[materialId] || metalPalette.stainless
  const color = new THREE.Color(preset.color).offsetHSL(0, 0, tone)
  return (
    <meshStandardMaterial
      color={color}
      metalness={preset.metalness}
      roughness={roughness ?? preset.roughness}
      envMapIntensity={1.15}
    />
  )
}

function DarkCutout() {
  return <meshStandardMaterial color="#14181c" metalness={0.4} roughness={0.55} />
}

function ScrewHead({ position, scale = 1, materialId }) {
  return (
    <group position={position} scale={scale}>
      <mesh castShadow receiveShadow position={[0, 0.035, 0]}>
        <cylinderGeometry args={[0.18, 0.18, 0.07, 40]} />
        <Metal materialId={materialId} tone={0.08} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.078, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <boxGeometry args={[0.22, 0.042, 0.024]} />
        <DarkCutout />
      </mesh>
      <mesh position={[0, 0.079, 0]} rotation={[Math.PI / 2, 0, Math.PI / 2]}>
        <boxGeometry args={[0.22, 0.042, 0.024]} />
        <DarkCutout />
      </mesh>
    </group>
  )
}

function Plate({ position, size = [1.5, 0.16, 1.1], materialId, holes = [] }) {
  return (
    <group position={position}>
      <RoundedBox args={size} radius={0.08} smoothness={10} castShadow receiveShadow>
        <Metal materialId={materialId} />
      </RoundedBox>
      {holes.map(([x, z], index) => (
        <group key={`${x}-${z}-${index}`} position={[x, size[1] / 2 + 0.01, z]}>
          <mesh rotation={[0, 0, 0]}>
            <cylinderGeometry args={[0.16, 0.16, 0.024, 40]} />
            <DarkCutout />
          </mesh>
          <mesh position={[0, 0.014, 0]}>
            <torusGeometry args={[0.17, 0.018, 10, 42]} />
            <Metal materialId={materialId} tone={0.1} roughness={0.18} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function HingeModel({ materialId }) {
  return (
    <group rotation={[-0.28, -0.58, 0.18]} scale={1.18}>
      <Plate position={[-1.25, 0, 0]} size={[1.35, 0.16, 1.18]} materialId={materialId} holes={[[-0.36, -0.32], [0.36, -0.32], [-0.36, 0.34], [0.36, 0.34]]} />
      <Plate position={[1.05, 0.08, 0.18]} size={[1.65, 0.16, 0.82]} materialId={materialId} holes={[[-0.46, -0.22], [0.46, -0.22], [-0.46, 0.22], [0.46, 0.22]]} />
      <RoundedBox args={[1.28, 0.34, 0.52]} radius={0.12} smoothness={12} position={[0.92, 0.34, 0.18]} castShadow receiveShadow>
        <Metal materialId={materialId} tone={0.05} />
      </RoundedBox>
      <group position={[-0.16, 0.32, 0.08]} rotation={[0, 0, Math.PI / 2]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.18, 0.18, 1.05, 48]} />
          <Metal materialId={materialId} tone={0.02} />
        </mesh>
        <mesh position={[0, 0.01, 0]}>
          <cylinderGeometry args={[0.105, 0.105, 1.14, 48]} />
          <Metal materialId={materialId} tone={0.14} roughness={0.18} />
        </mesh>
      </group>
      <RoundedBox args={[0.52, 0.22, 1.28]} radius={0.09} smoothness={10} position={[-0.56, 0.24, 0.04]} rotation={[0, 0, -0.38]} castShadow receiveShadow>
        <Metal materialId={materialId} tone={0.06} />
      </RoundedBox>
      <mesh position={[-1.25, 0.14, 0.02]} rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.38, 0.38, 0.075, 64]} />
        <Metal materialId={materialId} tone={0.09} />
      </mesh>
      <ScrewHead position={[0.62, 0.47, -0.1]} materialId={materialId} />
      <ScrewHead position={[1.22, 0.47, -0.1]} materialId={materialId} />
    </group>
  )
}

function SlideModel({ materialId }) {
  const holes = [-1.35, -0.7, 0.15, 0.85, 1.35]
  return (
    <group rotation={[-0.18, -0.72, 0.08]} scale={1.15}>
      {[0, 0.18, 0.36].map((y, index) => (
        <RoundedBox key={y} args={[3.6 - index * 0.52, 0.13, 0.36]} radius={0.035} smoothness={8} position={[0, y, index * 0.12]} castShadow receiveShadow>
          <Metal materialId={materialId} tone={index * 0.05} />
        </RoundedBox>
      ))}
      {holes.map((x) => (
        <mesh key={x} position={[x, 0.44, 0.18]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 0.032, 32]} />
          <DarkCutout />
        </mesh>
      ))}
      {[-1.35, -0.7, 0, 0.7, 1.35].map((x) => (
        <mesh key={`ball-${x}`} position={[x, 0.28, -0.08]} castShadow>
          <sphereGeometry args={[0.08, 24, 24]} />
          <Metal materialId={materialId} tone={0.12} roughness={0.16} />
        </mesh>
      ))}
    </group>
  )
}

function HandleModel({ materialId }) {
  return (
    <group rotation={[-0.08, -0.66, 0.06]} scale={1.22}>
      <mesh position={[0, 0.72, 0]} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
        <cylinderGeometry args={[0.13, 0.13, 2.55, 42]} />
        <Metal materialId={materialId} tone={0.08} roughness={0.2} />
      </mesh>
      {[-1.08, 1.08].map((x) => (
        <group key={x} position={[x, 0.28, 0]}>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.11, 0.11, 0.82, 40]} />
            <Metal materialId={materialId} tone={0.05} />
          </mesh>
          <mesh position={[0, -0.45, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.25, 0.18, 0.12, 42]} />
            <Metal materialId={materialId} tone={0.02} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function ConnectorModel({ materialId }) {
  return (
    <group rotation={[-0.3, -0.56, 0.16]} scale={1.18}>
      <RoundedBox args={[1.55, 0.16, 1.55]} radius={0.045} smoothness={8} position={[-0.45, 0, 0]} castShadow receiveShadow>
        <Metal materialId={materialId} />
      </RoundedBox>
      <RoundedBox args={[1.55, 0.16, 1.55]} radius={0.045} smoothness={8} position={[0.35, 0.66, 0]} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
        <Metal materialId={materialId} tone={0.04} />
      </RoundedBox>
      <RoundedBox args={[0.18, 0.74, 1.55]} radius={0.025} smoothness={6} position={[0.32, 0.32, 0]} castShadow receiveShadow>
        <Metal materialId={materialId} tone={0.1} />
      </RoundedBox>
      {[[-0.83, -0.45], [-0.28, 0.34], [0.26, -0.45]].map(([x, z]) => (
        <mesh key={`${x}-${z}`} position={[x, 0.1, z]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.14, 0.14, 0.035, 36]} />
          <DarkCutout />
        </mesh>
      ))}
      {[[0.42, 0.86, -0.44], [0.42, 0.35, 0.36], [0.42, 1.36, 0.36]].map(([x, y, z]) => (
        <mesh key={`${y}-${z}`} position={[x, y, z]} rotation={[0, Math.PI / 2, 0]}>
          <cylinderGeometry args={[0.14, 0.14, 0.035, 36]} />
          <DarkCutout />
        </mesh>
      ))}
    </group>
  )
}

function BoltModel({ materialId }) {
  const threadRings = useMemo(() => Array.from({ length: 12 }, (_, index) => -0.88 + index * 0.15), [])
  return (
    <group rotation={[0.08, -0.86, -0.1]} scale={1.22}>
      <mesh position={[0.35, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
        <cylinderGeometry args={[0.22, 0.22, 2.25, 48]} />
        <Metal materialId={materialId} />
      </mesh>
      {threadRings.map((x) => (
        <mesh key={x} position={[x, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.225, 0.018, 8, 36]} />
          <Metal materialId={materialId} tone={0.07} roughness={0.22} />
        </mesh>
      ))}
      <mesh position={[1.62, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
        <cylinderGeometry args={[0.48, 0.48, 0.48, 64]} />
        <Metal materialId={materialId} tone={0.05} />
      </mesh>
      <mesh position={[1.88, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.25, 0.25, 0.035, 6]} />
        <DarkCutout />
      </mesh>
    </group>
  )
}

function ConcealedHingeModel({ materialId }) {
  return (
    <group rotation={[-0.24, -0.52, 0.18]} scale={1.14}>
      <Plate position={[-0.82, 0, 0]} size={[1.2, 0.18, 1.35]} materialId={materialId} holes={[[-0.32, -0.42], [0.32, 0.42]]} />
      <Plate position={[0.96, 0.08, 0.04]} size={[1.22, 0.18, 1.35]} materialId={materialId} holes={[[-0.32, -0.42], [0.32, 0.42]]} />
      <group position={[0.05, 0.34, 0.02]}>
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
          <cylinderGeometry args={[0.24, 0.24, 1.32, 54]} />
          <Metal materialId={materialId} tone={0.05} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]} position={[0, 0.02, 0]}>
          <cylinderGeometry args={[0.13, 0.13, 1.46, 54]} />
          <Metal materialId={materialId} tone={0.13} roughness={0.2} />
        </mesh>
      </group>
      <RoundedBox args={[0.72, 0.24, 0.42]} radius={0.09} smoothness={8} position={[-0.34, 0.34, 0.04]} rotation={[0, 0, -0.28]} castShadow receiveShadow>
        <Metal materialId={materialId} tone={0.08} />
      </RoundedBox>
      <RoundedBox args={[0.72, 0.24, 0.42]} radius={0.09} smoothness={8} position={[0.46, 0.35, 0.04]} rotation={[0, 0, 0.28]} castShadow receiveShadow>
        <Metal materialId={materialId} tone={0.08} />
      </RoundedBox>
    </group>
  )
}

function ProductModel({ product, autoRotate }) {
  const root = useRef(null)

  useFrame((_, delta) => {
    if (!root.current || !autoRotate) return
    root.current.rotation.y += delta * 0.38
  })

  const model = {
    hinge: <HingeModel materialId={product.materialId} />,
    slide: <SlideModel materialId={product.materialId} />,
    handle: <HandleModel materialId={product.materialId} />,
    connector: <ConnectorModel materialId={product.materialId} />,
    bolt: <BoltModel materialId={product.materialId} />,
    concealedHinge: <ConcealedHingeModel materialId={product.materialId} />,
  }[product.modelType] || <HingeModel materialId={product.materialId} />

  return <group ref={root}>{model}</group>
}

function CameraReset({ resetNonce }) {
  const { camera } = useThree()
  const controls = useRef(null)

  useEffect(() => {
    camera.position.set(4, 2.8, 5.2)
    camera.lookAt(0, 0.15, 0)
    controls.current?.reset()
  }, [camera, resetNonce])

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enableDamping
      dampingFactor={0.08}
      minDistance={2.8}
      maxDistance={8}
      target={[0, 0.12, 0]}
    />
  )
}

export function HardwareViewer({ product, autoRotate, resetNonce, onCanvasReady }) {
  return (
    <Canvas
      className="hardware-canvas"
      camera={{ position: [4, 2.8, 5.2], fov: 38 }}
      shadows
      dpr={[1, 1.7]}
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.08
        onCanvasReady?.(gl.domElement)
      }}
    >
      <ambientLight intensity={0.65} />
      <directionalLight position={[4.5, 6, 5]} intensity={3.4} castShadow shadow-mapSize={[1024, 1024]} />
      <directionalLight position={[-4, 2.5, -2]} intensity={1.2} color="#dbeafe" />
      <spotLight position={[0, 4.2, 2.8]} angle={0.5} penumbra={0.65} intensity={2.1} color="#ffffff" />
      <Environment preset="studio" />
      <group position={[0, 0.15, 0]}>
        <ProductModel key={product.id} product={product} autoRotate={autoRotate} />
      </group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.68, 0]} receiveShadow>
        <circleGeometry args={[2.6, 96]} />
        <meshStandardMaterial color="#edf2f7" roughness={0.58} metalness={0.02} />
      </mesh>
      <ContactShadows frames={1} position={[0, -0.66, 0]} opacity={0.28} scale={5.2} blur={2.6} far={3} />
      <CameraReset resetNonce={resetNonce} />
    </Canvas>
  )
}
