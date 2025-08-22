export default function Footer() {
    return (
      <footer className="border-t border-neutral-900">
        <div className="container-x py-10 text-sm text-neutral-400 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} • Monocular 3D Tracking Demo</p>
          <p>By <span className="text-neutral-300">Siddharth Sharma </span></p>
        </div>
      </footer>
    );
  }
  