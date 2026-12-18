import Link from "next/link";
import { ASSETS } from "@/lib/data";

export default function NotFound() {
  return (
    <section
      className="w-full min-h-[80vh] px-4 py-28 flex flex-col items-center justify-center gap-10"
      style={{ backgroundColor: "var(--token-grey-80)" }}
    >
      <img
        src={ASSETS.notFoundImage}
        alt="404 Not Found"
        className="w-full max-w-[678px] h-auto object-contain"
      />
      <div className="flex flex-col items-center gap-4">
        <h4 className="text-h4 text-center" style={{ color: "var(--token-cream)" }}>
          Looks like you lost you way home
        </h4>
        <Link
          href="/"
          className="rounded-[27px] px-6 py-4 text-body-s-caps font-medium text-white transition-transform hover:scale-105"
          style={{ backgroundColor: "var(--token-orange)" }}
        >
          take me back
        </Link>
      </div>
    </section>
  );
}
