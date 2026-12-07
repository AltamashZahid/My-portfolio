import { footer } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container flex flex-col gap-3 py-8 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>{footer.text}</p>
        <a href="#top" className="link-underline w-fit">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
