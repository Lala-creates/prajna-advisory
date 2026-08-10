export default function Footer() {
  return (
    <footer className="border-t border-white/15">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-6 py-8 text-sm text-slate-300 sm:flex-row lg:px-8">
        <p>
          © {new Date().getFullYear()} Prajna Advisory Inc. All rights reserved.
        </p>

        <p>Toronto, Canada</p>
      </div>
    </footer>
  );
}