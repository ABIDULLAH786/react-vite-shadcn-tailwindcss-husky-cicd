import React from 'react';
import { Link } from 'react-router-dom';
import {
  Globe,
  HelpCircle,
  Settings,
  Moon,
  Download,
  Sun
} from 'lucide-react'; 
import { Container } from '../common/Container';
import { useUserPreferences } from '@/store/useUserPreferences';
import { Button } from '../ui/button';
import { BRAND_NAME } from '@/constants/constants';


export const MainHeader: React.FC = () => {

  const theme = useUserPreferences((state) => state.theme);
  const toggleTheme = useUserPreferences((state) => state.toggleTheme);
  return (
    <Container>
      <header className="h-[48px]  flex items-center justify-between px-4 select-none">

        {/* LEFT: Logo & Main Nav */}
        <div className="flex items-center gap-6 h-full">
          <Link to="/" className="flex items-center gap-2">
            <div className="text-primary font-bold text-xl tracking-tighter italic">
              {BRAND_NAME}
            </div>
          </Link>
        </div>
        {/* RIGHT: Utilities & Auth */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 text-muted-foreground mr-2">
            {/* Utility Icons using Ghost Icon Variant */}
            <Button variant="ghost" size="icon-sm" className="hover:text-foreground">
              <Globe size={18} />
            </Button>
            <Button variant="ghost" size="icon-sm" className="hover:text-foreground">
              <HelpCircle size={18} />
            </Button>
            <Button variant="ghost" size="icon-sm" className="hover:text-foreground">
              <Settings size={18} />
            </Button>
            <Button variant="ghost" size="icon-sm" className="hover:text-foreground">
              <Download size={18} />
            </Button>
            
            {/* Theme Toggle */}
            <Button 
              variant="ghost" 
              size="icon-sm" 
              onClick={toggleTheme}
              className={theme === 'dark' ? 'text-primary' : 'text-muted-foreground'}
            >
              {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
            </Button>
          </div>

          <div className="flex items-center gap-2">
            {/* Log In - Ghost variant keeps it clean */}
            <Button variant="secondary" size="sm" className="">
              Log In
            </Button>
            
            {/* Sign Up - Uses our primary Yellow theme automatically */}
            <Button variant="default" size="sm">
              Sign Up
            </Button>
          </div>
        </div>
      </header>
    </Container>

  );
};