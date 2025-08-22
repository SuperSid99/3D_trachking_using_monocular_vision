"use client";


import SectionHeading from "@/components/SectionHeading";
import UploadPanel from "@/components/UploadPanel";
import ProgressBar from "@/components/ProgressBar";
import TrajectoryViewer from "@/components/TrajectoryViewer";
import { useState } from "react";
import type { TrajectoryPoint } from "@/lib/types";
import { generateHelixTrajectory } from "@/lib/sample";
import ErrorText from "@/components/ErrorText";

export default function Home() {
const [file, setFile] = useState<File | null>(null);
// const [videoUrl, setVideoUrl] = useState<string | null>(null);
const [processing, setProcessing] = useState(false);
const [progress, setProgress] = useState(0);
// Demo trajectory ON by default
const [trajectory, setTrajectory] = useState<TrajectoryPoint[] | null>(generateHelixTrajectory(800));


function onPick(f?: File) {
if (!f) {
// setFile(null); setVideoUrl(null); setProgress(0);
setTrajectory(generateHelixTrajectory(800));
return;
}
setFile(f);
// setVideoUrl(URL.createObjectURL(f));
setProgress(0);
// hide demo until processed for this file
setTrajectory(null);
}


async function handleProcess() {
if (!file) return;
setProcessing(true);
setProgress(0);
for (let i = 1; i <= 20; i++) { await new Promise(r => setTimeout(r, 90)); setProgress(Math.round((i/20)*100)); }
// TODO: replace with backend fetch; demo uses a helix
setTrajectory(generateHelixTrajectory(900));
setProcessing(false);
}



return (
  <main>

<ErrorText />
  <section className="section">
  <div className="container-x space-y-4">
  <div className="inline-flex items-center gap-2 badge">
  <span>Master&apos;s Thesis — The Pennsylvania State University</span>
  </div>
  <h1 className="text-4xl md:text-6xl">Human Tracking In 3D Space Through Monocular Vision</h1>
  <div className="flex flex-wrap gap-2">
  <a className="btn-primary" href="https://etda.libraries.psu.edu/catalog/29519szs7214">Read it here</a>
  </div>
  </div>
  </section>

{/* Overview */}
<section id="overview" className="section">
<div className="container-x">
<SectionHeading title="Overview" />
<div className="card card-pad mt-6">
<p className="text-neutral-300">This is my Master&apos;s Thesis, I worked on it for a little over a year. The thesis focuses on the object tracking problem in computer vision. Specifically Tracking people/objects in 3D space without the use of special equipment for depth estimation. That is, just using images and videos from a regular smartphone camera, the program can accurately calculate the location of the subject in the 3D surroundings that it exists in.
</p>
</div>
</div>
</section>



{/* Algorithm */}
<section id="algorithm" className="section">
<div className="container-x">
<SectionHeading title="Algorithm" />
<div className="grid gap-4 md:grid-cols-2 mt-6">
<div className="card card-pad">
<h3 className="mb-3">Pipeline</h3>
<ul className="list-disc pl-5 text-neutral-300 space-y-2">
<li>Estimate scene geometry from monocular cues (vanishing lines / horizon).</li>
<li>Track object keypoints across frames in image space.</li>
<li>Lift 2D tracks to 3D via projective constraints + scale calibration.</li>
<li>Smooth & regularize the trajectory for stability.</li>
</ul>
</div>
<div className="card card-pad">
<h3 className="mb-3">Notes</h3>
<ul className="list-disc pl-5 text-neutral-300 space-y-2">
<li>Single‑camera input; no stereo/depth sensor required.</li>
<li>Output is a 3D polyline ready for interactive inspection.</li>
</ul>
</div>
</div>
</div>
</section>



{/* Side‑by‑side Demo (Upload ⟷ 3D) */}
<section id="demo" className="section">
<div className="container-x">
<SectionHeading title="Demo" />
<div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
{/* Left: Upload (inside your two-column Demo grid) */}
<div className="card card-pad space-y-4 h-full">
  <h3 className="text-lg">Upload</h3>

  <UploadPanel onPick={onPick} fileName={file?.name ?? null} />

  <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
    <button
      className="btn-primary"
      onClick={handleProcess}
      disabled={!file || processing}
      title={!file ? "Select a video first" : ""}
    >
      {processing ? "Processing…" : "Process"}
    </button>
    <div className="flex-1">
      <ProgressBar value={progress} />
    </div>
    <button className="btn-ghost" onClick={() => onPick(undefined)}>
      Reset
    </button>
  </div>
</div>




{/* Right: 3D Viewer */}
<div className="space-y-4 h-full">
  <div className="card p-2 h-[420px] sm:h-[520px]">
    <TrajectoryViewer path={trajectory} />
  </div>
  <div className="card card-pad text-sm text-neutral-300">
    <p>Interactive 3D trajectory viewer. Orbit, pan, and zoom.</p>
  </div>
</div>

</div>
</div>
</section>
</main>
);
}