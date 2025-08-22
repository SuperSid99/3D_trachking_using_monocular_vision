import type { TrajectoryPoint } from "@/lib/types";


export function generateHelixTrajectory(steps = 800): TrajectoryPoint[] {
const pts: TrajectoryPoint[] = [];
const height = 10;
const turns = 3;
for (let i = 0; i < steps; i++) {
const t = (i / steps) * Math.PI * 2 * turns;
const x = Math.cos(t) * 3;
const y = (i / steps) * height - height / 2;
const z = Math.sin(t) * 3;
pts.push([x, y, z]);
}
return pts;
}