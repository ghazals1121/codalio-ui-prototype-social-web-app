import { Separator } from "./ui/separator";



export default function Footer() {
  return (
    <footer className="mt-10">
      <Separator />
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 text-xs text-muted-foreground md:px-6">
        <span>© {new Date().getFullYear()} Social Web App</span>
        <span>Built for meaningful conversations.</span>
      </div>
    </footer>
  );
}