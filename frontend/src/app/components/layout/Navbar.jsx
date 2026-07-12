import Logo from "./Logo";
import Button from "../ui/Button";
import { NavLink } from "react-router-dom";
const Navbar = () => {
  return (
    <nav className="border-b border-[var(--border)] bg-[var(--background)]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">

        <Logo />

        <div className="flex items-center gap-4">

           <NavLink to="/docs">
           <Button variant="ghost">
            Docs
          </Button>
           </NavLink>
          

          <NavLink to='/pricing'>
          <Button variant="ghost">
            Pricing
          </Button>
          </NavLink>

          <NavLink to='/signup'>
            <Button variant="default">
            Get Started
          </Button>
          </NavLink>

        </div>

      </div>
    </nav>
  );
};

export default Navbar;