import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function FloatingCore({ hovered }) {
    const groupRef = useRef()
    const coreRef = useRef()
    const debrisRef = useRef()

    /* ── Fractured core geometry ── */
    const coreGeo = useMemo(() => {
        const geo = new THREE.IcosahedronGeometry(1.6, 1)
        const pos = geo.attributes.position
        const vertex = new THREE.Vector3()
        for (let i = 0; i < pos.count; i++) {
            vertex.fromBufferAttribute(pos, i)
            const noise = 0.85 + Math.random() * 0.3
            vertex.multiplyScalar(noise)
            pos.setXYZ(i, vertex.x, vertex.y, vertex.z)
        }
        pos.needsUpdate = true
        geo.computeVertexNormals()
        return geo
    }, [])

    /* ── Debris shards ── */
    const debrisData = useMemo(() => {
        const shards = []
        for (let i = 0; i < 30; i++) {
            const radius = 2.5 + Math.random() * 2
            const theta = Math.random() * Math.PI * 2
            const phi = (Math.random() - 0.5) * Math.PI
            shards.push({
                position: [
                    radius * Math.cos(phi) * Math.cos(theta),
                    radius * Math.sin(phi),
                    radius * Math.cos(phi) * Math.sin(theta),
                ],
                scale: 0.04 + Math.random() * 0.1,
                speed: 0.3 + Math.random() * 0.6,
                offset: Math.random() * Math.PI * 2,
            })
        }
        return shards
    }, [])

    useFrame((state) => {
        const t = state.clock.elapsedTime

        if (groupRef.current) {
            groupRef.current.rotation.y = t * 0.08
            groupRef.current.rotation.x = Math.sin(t * 0.05) * 0.1
        }

        /* Core pulse */
        if (coreRef.current) {
            const scale = hovered ? 1.15 : 1 + Math.sin(t * 0.8) * 0.03
            coreRef.current.scale.setScalar(scale)
            coreRef.current.rotation.y += hovered ? 0.015 : 0.003
            coreRef.current.rotation.z += 0.001
        }

        /* Debris orbit */
        if (debrisRef.current) {
            debrisRef.current.children.forEach((child, i) => {
                const d = debrisData[i]
                const explodeFactor = hovered ? 1.5 : 1
                const angle = t * d.speed + d.offset
                const r = (2.5 + Math.sin(angle) * 0.5) * explodeFactor
                child.position.x = r * Math.cos(angle + d.offset)
                child.position.y = d.position[1] + Math.sin(t * 0.6 + d.offset) * 0.3
                child.position.z = r * Math.sin(angle + d.offset)
                child.rotation.x = t * d.speed
                child.rotation.z = t * d.speed * 0.5
            })
        }
    })

    return (
        <group ref={groupRef}>
            {/* Inner amber light */}
            <pointLight color="#ffab40" intensity={3} distance={6} decay={2} />
            <pointLight color="#ff6b2b" intensity={1.5} distance={4} decay={2} position={[0, 1, 0]} />

            {/* Core mesh */}
            <mesh ref={coreRef} geometry={coreGeo}>
                <meshStandardMaterial
                    color="#0a1628"
                    roughness={0.4}
                    metalness={0.8}
                    transparent
                    opacity={0.6}
                />
            </mesh>

            {/* Wireframe overlay */}
            <mesh geometry={coreGeo}>
                <meshBasicMaterial
                    color="#00e5ff"
                    wireframe
                    transparent
                    opacity={0.35}
                />
            </mesh>

            {/* Outer glow shell */}
            <mesh scale={1.8}>
                <icosahedronGeometry args={[1, 1]} />
                <meshBasicMaterial
                    color="#00e5ff"
                    transparent
                    opacity={0.03}
                    side={THREE.BackSide}
                />
            </mesh>

            {/* Debris */}
            <group ref={debrisRef}>
                {debrisData.map((d, i) => (
                    <mesh key={i} position={d.position} scale={d.scale}>
                        <tetrahedronGeometry args={[1, 0]} />
                        <meshStandardMaterial
                            color="#00e5ff"
                            emissive="#00e5ff"
                            emissiveIntensity={0.6}
                            roughness={0.3}
                            metalness={0.9}
                        />
                    </mesh>
                ))}
            </group>
        </group>
    )
}
