import Logo from "./Logo";
import Button from "../ui/Button";

const Navbar = () => {
  return (
    <nav className="border-b border-[var(--border)] bg-[var(--background)]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">

        <Logo />

        <div className="flex items-center gap-4">

          <Button variant="ghost">
            Docs
          </Button>

          <Button variant="ghost">
            Pricing
          </Button>

          <Button variant="default">
            Get Started
          </Button>

        </div>

      </div>
    </nav>
  );
};

export default Navbar;