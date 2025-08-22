"use client";


import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line, OrbitControls, GizmoHelper, GizmoViewport, Html } from "@react-three/drei";
import { useMemo, useRef, useState } from "react";
import type { TrajectoryPoint } from "@/lib/types";


function MovingDot({ path }: { path: TrajectoryPoint[] }) {
const dot = useRef<THREE.Mesh>(null!);
const [t, setT] = useState(0);
const vecs = useMemo(() => path.map(([x, y, z]) => new THREE.Vector3(x, y, z)), [path]);
useFrame((_, delta) => {
const speed = 0.15;
const nextT = (t + delta / speed) % 1;
setT(nextT);
const idx = Math.floor(nextT * (vecs.length - 1));
dot.current.position.copy(vecs[idx]);
});
return (
<mesh ref={dot}>
<sphereGeometry args={[0.08, 16, 16]} />
<meshStandardMaterial emissive={new THREE.Color("#3b82f6")} emissiveIntensity={2} />
</mesh>
);
}


export default function TrajectoryViewer({ path }: { path: TrajectoryPoint[] | null }) {
const points = useMemo(() => {
if (!path || !path.length) return [] as THREE.Vector3[];
return path.map(([x, y, z]) => new THREE.Vector3(x, y, z));
}, [path]);


return (
<div className="card p-2 h-[420px] sm:h-[520px]">
<Canvas camera={{ position: [6, 6, 6], fov: 55 }}>
<ambientLight intensity={0.5} />
<pointLight position={[5, 10, 5]} intensity={30} />
<gridHelper args={[30, 30, "#333333", "#222222"]} />
<axesHelper args={[2]} />
{points.length > 1 ? (
<>
<Line points={points} color="white" />
<MovingDot path={path!} />
</>
) : (
<Html center>
<div className="text-neutral-400 text-sm">No trajectory</div>
</Html>
)}
<OrbitControls enableDamping />
<GizmoHelper alignment="bottom-right" margin={[80, 80]}>
<GizmoViewport axisColors={["#ff4d4d", "#4dff4d", "#4da6ff"]} labelColor="white" />
</GizmoHelper>
</Canvas>
</div>
);
}