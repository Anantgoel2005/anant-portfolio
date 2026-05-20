export default function Footer() {
  return (
    <footer className="py-8 text-center border-t border-border/50 bg-background relative z-10">
      <p className="text-muted-foreground text-sm font-mono">
        Designed & Built by <span className="text-primary">Anant Goel</span>
      </p>
      <p className="text-muted-foreground/60 text-xs mt-2 font-mono">
        Powered by Next.js, Tailwind CSS & Framer Motion
      </p>
    </footer>
  );
}
