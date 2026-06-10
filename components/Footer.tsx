export default function Footer() {
  return (
    <footer className="border-t border-line px-6 py-10">
      <div className="mx-auto flex max-w-3xl flex-col items-center justify-between gap-4 md:flex-row">
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-faint">
          Raj Magdum — {new Date().getFullYear()}
        </p>
        <div className="flex gap-8">
          <a
            href="mailto:rehansanadi007@gmail.com"
            data-cursor
            className="font-mono text-[10px] uppercase tracking-[0.25em] text-faint transition-colors duration-300 hover:text-foreground"
          >
            Email
          </a>
          <a
            href="https://github.com/RajMagdum05"
            target="_blank"
            rel="noreferrer"
            data-cursor
            className="font-mono text-[10px] uppercase tracking-[0.25em] text-faint transition-colors duration-300 hover:text-foreground"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
