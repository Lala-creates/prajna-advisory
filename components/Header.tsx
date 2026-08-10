import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-white/15">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
        <Link href="/" className="flex items-center">
          <Image
            src="/prajna-logonew.png"
            alt="Prajna Advisory"
            width={260}
            height={90}
            priority
            className="h-auto w-[260px]"
          />
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-slate-200 md:flex">
          <Link href="/services" className="transition hover:text-white">
            Services
          </Link>

          <Link href="/about" className="transition hover:text-white">
            About
          </Link>

          <Link href="/ai-solutions" className="transition hover:text-white">
            AI Solutions
          </Link>

          <Link href="/insights" className="transition hover:text-white">
            Insights
          </Link>

          <a
            href="mailto:contact@prajnaadvisory.com"
            className="rounded-md border border-white/30 px-4 py-2 text-white transition hover:border-white/60 hover:bg-white/10"
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}