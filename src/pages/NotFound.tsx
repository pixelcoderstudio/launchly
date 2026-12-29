import { ArrowLeft, Compass } from "lucide-react";
import { useSEO } from "../hooks";
import { Button } from "../components/ui";

export default function NotFound() {
  useSEO("Page not found");
  return (
    <section className="relative grid min-h-[80vh] place-items-center overflow-hidden bg-page px-4 pt-28 text-center">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" aria-hidden />
      <div className="relative">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-tint text-indigo"><Compass className="h-8 w-8" /></span>
        <p className="mt-6 font-display text-8xl font-bold text-gradient">404</p>
        <h1 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">This page drifted off course.</h1>
        <p className="mx-auto mt-3 max-w-md text-muted">The page you’re looking for doesn’t exist or has moved.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><Button to="/"><ArrowLeft className="h-4 w-4" />Back home</Button><Button to="/demo" variant="secondary">Open demo</Button></div>
      </div>
    </section>
  );
}
