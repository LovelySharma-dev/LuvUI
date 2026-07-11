const Footer = () => {
  return (
    <footer className="border-t border-[var(--border)] py-8 text-center text-sm text-[var(--muted-foreground)]">
      © {new Date().getFullYear()} LuvUI. Made with 💜 by Lovely.
    </footer>
  );
};

export default Footer;