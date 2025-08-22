import { Film, LineChart, Orbit } from "lucide-react";

const items = [
  { icon: Film,      title: "Upload & Preview",      desc: "Drag and drop a video, or pick a file. Inline preview." },
  { icon: LineChart, title: "Processing Feedback",   desc: "Progress indicators while your model computes trajectories." },
  { icon: Orbit,     title: "Interactive 3D View",   desc: "Orbit, pan, and zoom through the generated 3D path." },
];

export default function FeatureGrid() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4" id="features">
      {items.map(({ icon: Icon, title, desc }) => (
        <div key={title} className="card-hover p-5">
          <div className="flex items-center gap-3 mb-2">
            <Icon className="h-5 w-5 text-blue-400" />
            <h3 className="font-semibold">{title}</h3>
          </div>
          <p className="text-sm text-neutral-300">{desc}</p>
        </div>
      ))}
    </div>
  );
}
