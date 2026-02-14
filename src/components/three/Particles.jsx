import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function Particles({ count = 600 }) {
    const meshRef = useRef()

    const { positions, speeds, offsets } = useMemo(() => {
        const positions = new Float32Array(count * 3)
        const speeds = new Float32Array(count)
        const offsets = new Float32Array(count)

        for (let i = 0; i < count; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 30
            positions[i * 3 + 1] = (Math.random() - 0.5) * 30
            positions[i * 3 + 2] = (Math.random() - 0.5) * 20
            speeds[i] = 0.01 + Math.random() * 0.03
            offsets[i] = Math.random() * Math.PI * 2
        }

        return { positions, speeds, offsets }
    }, [count])

    useFrame((state) => {
        if (!meshRef.current) return
        const geo = meshRef.current.geometry
        const pos = geo.attributes.position
        const t = state.clock.elapsedTime

        for (let i = 0; i < count; i++) {
            pos.array[i * 3 + 1] += speeds[i]
            pos.array[i * 3] += Math.sin(t * 0.3 + offsets[i]) * 0.002

            if (pos.array[i * 3 + 1] > 15) {
                pos.array[i * 3 + 1] = -15
            }
        }
        pos.needsUpdate = true
    })

    return (
        <points ref={meshRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={count}
                    array={positions}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                color="#00e5ff"
                size={0.04}
                transparent
                opacity={0.4}
                sizeAttenuation
                depthWrite={false}
                blending={THREE.AdditiveBlending}
            />
        </points>
    )
}
