import { Home, Search, Library, PlusSquare, Heart, Menu, X } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { icon: Home, label: "Home", path: "/" },
    { icon: Search, label: "Search", path: "/search" },
    { icon: Library, label: "Your Library", path: "/library" },
  ];

  const toggleSidebar = () => setIsOpen(!isOpen);
  const closeSidebar = () => setIsOpen(false);

  return (
    <>
      {/* Header móvil con botón hamburguesa y logo */}
      <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-sidebar-background/95 backdrop-blur-xl border-b border-sidebar-border flex items-center justify-between px-4 lg:hidden shadow-sm">
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-lg bg-sidebar-accent text-sidebar-foreground hover:bg-sidebar-border transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
        
        <h1 className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
          MimiMusic
        </h1>
        
        <ThemeToggle />
      </header>

      {/* Overlay (solo móvil cuando está abierto) */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/70 z-40 lg:hidden backdrop-blur-sm"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:static
          top-0 left-0 
          w-72 lg:w-60
          h-full
          bg-sidebar-background
          flex flex-col 
          border-r border-sidebar-border
          z-40
          transition-transform duration-300 ease-in-out
          shadow-2xl lg:shadow-none
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Logo (solo desktop) */}
        <div className="p-6 hidden lg:flex lg:items-center lg:justify-between border-b border-sidebar-border">
          <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            MimiMusic
          </h1>
          <ThemeToggle />
        </div>

        {/* Logo (solo móvil, dentro del sidebar) */}
        <div className="p-6 lg:hidden border-b border-sidebar-border">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              MimiMusic
            </h1>
            <button
              onClick={closeSidebar}
              className="p-2 rounded-lg hover:bg-sidebar-accent transition-colors"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 pt-4 overflow-y-auto">
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className="flex items-center gap-4 px-3 py-3 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
                  activeClassName="bg-sidebar-accent text-sidebar-primary font-semibold"
                  onClick={closeSidebar}
                >
                  <item.icon className="w-6 h-6" />
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Create Playlist */}
          <button
            onClick={closeSidebar}
            className="flex items-center gap-4 px-3 py-3 mt-6 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent transition-colors w-full"
          >
            <PlusSquare className="w-6 h-6" />
            <span>Create Playlist</span>
          </button>

          {/* Liked Songs */}
          <NavLink
            to="/liked"
            className="flex items-center gap-4 px-3 py-3 mt-2 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
            activeClassName="bg-sidebar-accent text-sidebar-primary font-semibold"
            onClick={closeSidebar}
          >
            <div className="w-6 h-6 bg-gradient-accent rounded flex items-center justify-center">
              <Heart className="w-4 h-4 fill-current" />
            </div>
            <span>Liked Songs</span>
          </NavLink>
        </nav>

        {/* Footer */}
        <div className="p-4 text-xs text-muted-foreground space-y-2 border-t border-sidebar-border">
          <p>Legal Notice: Demo with royalty-free music only</p>
          <p>© 2025 MimiCorporation</p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;