import { Search, Moon, Sun, Menu, LogOut, User as UserIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAuthStore } from '@/store/authStore';
import { toast } from 'sonner';

export function Navbar({ onToggleSidebar }) {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  
  // Get user initials for avatar
  const getUserInitials = () => {
    if (user?.name) {
      return user.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
    }
    return 'AD';
  };

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/login', { replace: true });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-card/95 backdrop-blur-md border-b border-border/50 z-50 shadow-sm transition-all duration-300">
      <div className="h-full px-4 md:px-6 flex items-center justify-between">
        <div className="flex items-center gap-3 md:gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleSidebar}
            className="lg:hidden transition-all duration-200 hover:bg-primary/10 hover:scale-105 active:scale-95"
          >
            <Menu className="h-5 w-5 transition-transform duration-200" />
          </Button>
          
          <div className="hidden lg:flex items-center gap-3 transition-all duration-300">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-md transition-all duration-300 hover:scale-110 hover:rotate-3">
              <span className="text-primary-foreground font-bold text-sm">CS</span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                CardSto
              </span>
              <span className="text-xs text-muted-foreground -mt-1">Admin Panel</span>
            </div>
          </div>
        </div>

        <div className="flex-1 max-w-xl mx-4 hidden md:block">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground transition-colors duration-200 group-focus-within:text-primary" />
            <Input
              placeholder="Search customers..."
              className="pl-10 bg-background/50 backdrop-blur-sm border-border/50 transition-all duration-200 focus:ring-2 focus:ring-primary/20 focus:border-primary/50"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={toggleTheme}
            className="transition-all duration-200 hover:bg-primary/10 hover:scale-110 active:scale-95"
          >
            {theme === 'light' ? (
              <Moon className="h-5 w-5 transition-transform duration-200" />
            ) : (
              <Sun className="h-5 w-5 transition-transform duration-200" />
            )}
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className="hidden sm:flex items-center gap-3 ml-2 pl-3 border-l border-border/50 cursor-pointer transition-all duration-200 hover:opacity-80 hover:scale-105 active:scale-95 group">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-md transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <span className="text-primary-foreground text-xs font-semibold">
                    {getUserInitials()}
                  </span>
                </div>
                <div className="hidden lg:block transition-all duration-200">
                  <p className="text-sm font-semibold">{user?.name || 'Admin User'}</p>
                  <p className="text-xs text-muted-foreground">{user?.email || 'admin@cardsto.com'}</p>
                </div>
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 transition-all duration-200">
              <div className="px-2 py-1.5">
                <p className="text-sm font-semibold">{user?.name || 'Admin User'}</p>
                <p className="text-xs text-muted-foreground">{user?.email || 'admin@cardsto.com'}</p>
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem 
                onClick={handleLogout} 
                className="cursor-pointer transition-all duration-200 hover:bg-destructive/10 hover:text-destructive"
              >
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </nav>
  );
}
