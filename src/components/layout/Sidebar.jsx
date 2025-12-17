import { NavLink, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, X, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard', exact: false, matchPaths: ['/', '/dashboard'] },
  { icon: Users, label: 'Customers', path: '/customers', exact: true, matchPaths: ['/customers'] },
];

export function Sidebar({ isOpen, onClose }) {
  const location = useLocation();

  // Custom function to check if a menu item is active
  const isMenuActive = (item) => {
    if (item.matchPaths) {
      return item.matchPaths.some(path => {
        if (path === '/') {
          return location.pathname === '/' || location.pathname === '/dashboard';
        }
        return location.pathname === path || location.pathname.startsWith(path + '/');
      });
    }
    return location.pathname === item.path || location.pathname.startsWith(item.path + '/');
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm animate-in fade-in duration-300"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-16 left-0 bottom-0 w-64 bg-sidebar/95 backdrop-blur-md border-r border-sidebar-border/50 z-40 transition-all duration-300 ease-in-out shadow-lg",
          "lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Mobile Header */}
        <div className="flex items-center justify-between p-4 lg:hidden border-b border-sidebar-border/50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-md">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-sm">CardSto</span>
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onClose}
            className="transition-all duration-200 hover:bg-sidebar-accent hover:scale-110 active:scale-95"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2">
          <div className="px-2 py-1 mb-2">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Menu</p>
          </div>
          {menuItems.map((item, index) => {
            const isActive = isMenuActive(item);
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => window.innerWidth < 1024 && onClose()}
                end={item.exact}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 relative group",
                  "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:translate-x-1",
                  isActive
                    ? "bg-gradient-to-r from-primary/20 to-primary/10 text-sidebar-accent-foreground font-semibold shadow-md"
                    : "text-sidebar-foreground"
                )}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-primary rounded-r-full transition-all duration-200" />
                )}
                <div className={cn(
                  "transition-all duration-200",
                  isActive ? "scale-110" : "group-hover:scale-110"
                )}>
                  <item.icon className="h-5 w-5" />
                </div>
                <span className="transition-all duration-200">{item.label}</span>
                {isActive && (
                  <div className="ml-auto w-2 h-2 rounded-full bg-primary animate-pulse" />
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-sidebar-border/50">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Sparkles className="h-3 w-3" />
            <span>CardSto Admin v1.0</span>
          </div>
        </div>
      </aside>
    </>
  );
}
