import { Info } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
      <details className="group relative">
        <summary
          aria-label="About this project and its partners"
          title="About this project and its partners"
          className="flex size-11 cursor-pointer list-none items-center justify-center rounded-full bg-orange text-white transition-colors hover:bg-orange-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-body"
        >
          <Info aria-hidden="true" className="size-6" />
        </summary>
        <div className="absolute bottom-14 right-0 grid max-h-[75vh] w-max max-w-[calc(100vw-2rem)] gap-6 overflow-y-auto rounded-xl border border-border bg-white p-5 shadow-xl">
          <div className="flex flex-col gap-1">
            <a className="text-orange underline hover:text-orange-hover" href="https://hmsc.oregonstate.edu/research">
              Learn about research at Hatfield
            </a>
            <a className="text-orange underline hover:text-orange-hover" href="https://oregonstate.edu/">
              Oregon State University
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <img
              className="h-14 w-auto max-w-40 object-contain"
              src={`${import.meta.env.BASE_URL}images/cms-logo.webp`}
              alt="Coastal Monitoring Station"
            />
            <img
              className="h-12 w-auto max-w-40 object-contain"
              src={`${import.meta.env.BASE_URL}images/sea-grant-logo.webp`}
              alt="Coastal Monitoring Station"
            />
            <img
              className="h-14 w-auto max-w-40 object-contain"
              src={`${import.meta.env.BASE_URL}images/noaa-logo.webp`}
              alt="Coastal Monitoring Station"
            />
          </div>
          <p className="text-sm">Copyright/statements here</p>
        </div>
      </details>
    </footer>
  );
}
