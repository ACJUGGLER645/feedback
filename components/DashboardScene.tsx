
"use client";
import { Canvas } from "@react-three/fiber";
import { Sphere, MeshDistortMaterial, Float } from "@react-three/drei";

export const DashboardScene = () => {
    return (
        <div className="fixed inset-0 -z-10 w-full h-full pointer-events-none opacity-40">
            <Canvas camera={{ position: [0, 0, 5] }}>
                <ambientLight intensity={1.5} />
                <directionalLight position={[10, 10, 5]} intensity={2} color="#10b981" />
                <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
                    <Sphere args={[1.5, 64, 64]} position={[2, 0, -2]}>
                        <MeshDistortMaterial
                            color="#022c22"
                            emissive="#064e3b"
                            emissiveIntensity={0.5}
                            distort={0.6}
                            speed={3}
                            roughness={0.2}
                            metalness={0.8}
                        />
                    </Sphere>
                </Float>
                <Float speed={1.5} rotationIntensity={2} floatIntensity={1}>
                    <Sphere args={[1, 32, 32]} position={[-3, 2, -5]}>
                        <MeshDistortMaterial
                            color="#047857"
                            emissive="#065f46"
                            emissiveIntensity={0.2}
                            distort={0.4}
                            speed={2}
                            roughness={0.1}
                            metalness={0.5}
                        />
                    </Sphere>
                </Float>
            </Canvas>
        </div>
    );
};
