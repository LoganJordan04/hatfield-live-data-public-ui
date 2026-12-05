import { Link } from "react-router-dom";

export default function SiteHeader() {
  return (
    <header
      className="flex min-h-20 w-full items-stretch border-b border-border bg-white"
      aria-label="Hatfield Marine Science Center"
    >
      <div className="flex shrink-0 items-center px-4 py-3 sm:px-5">
        <Link
          to="/"
          aria-label="Oregon State University Hatfield Marine Science Center home"
          className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-body"
        >
          <img className="h-10 w-auto sm:h-12" src={`${import.meta.env.BASE_URL}images/osu-horizontal.webp`} alt="" />
        </Link>
      </div>
      <div className="self-stretch border-l border-border" aria-hidden="true" />
      <div className="flex min-w-0 flex-col justify-center px-4 py-3 leading-snug sm:px-5">
        <span className="text-sm font-normal text-body sm:text-base">Hatfield Marine Science Center</span>
        <span className="text-lg font-bold text-orange">Live data exploration</span>
      </div>
    </header>
  );
}
