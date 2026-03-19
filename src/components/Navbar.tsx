import React, { useState } from 'react';
import { 
  ShoppingBag, 
  User as UserIcon, 
  Menu, 
  X, 
  LogOut, 
  Settings,
  Search
} from 'lucide-react';
import { auth } from '../firebase';
import { 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut
} from 'firebase/auth';
import { useAuth } from '../context/AuthContext';
import { cn } from '../lib/utils';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenAdmin: () => void;
  isAdmin: boolean;
}

export default function Navbar({ cartCount, onOpenCart, onOpenAdmin, isAdmin }: NavbarProps) {
  const { user } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  const handleLogout = () => signOut(auth);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <h1 className="text-2xl font-serif italic tracking-tight text-stone-900">Noor</h1>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors">Collections</a>
            <a href="#" className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors">New Arrivals</a>
            <a href="#" className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors">Unstitched</a>
            <a href="#" className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors">Ready-to-Wear</a>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            <button className="p-2 text-stone-600 hover:text-stone-900 transition-colors">
              <Search className="w-5 h-5" />
            </button>
            
            <button 
              onClick={onOpenCart}
              className="p-2 text-stone-600 hover:text-stone-900 transition-colors relative"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-stone-900 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {user ? (
              <div className="flex items-center space-x-4">
                {isAdmin && (
                  <button 
                    onClick={onOpenAdmin}
                    className="p-2 text-stone-600 hover:text-stone-900 transition-colors"
                  >
                    <Settings className="w-5 h-5" />
                  </button>
                )}
                <button 
                  onClick={handleLogout}
                  className="p-2 text-stone-600 hover:text-stone-900 transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <button 
                onClick={handleLogin}
                className="flex items-center space-x-2 px-4 py-2 rounded-full border border-stone-200 text-sm font-medium text-stone-900 hover:bg-stone-50 transition-colors"
              >
                <UserIcon className="w-4 h-4" />
                <span>Login</span>
              </button>
            )}

            <button 
              className="md:hidden p-2 text-stone-600 hover:text-stone-900 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={cn(
        "md:hidden absolute top-16 left-0 right-0 bg-white border-b border-stone-200 transition-all duration-300 ease-in-out",
        isMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
      )}>
        <div className="px-4 pt-2 pb-6 space-y-4">
          <a href="#" className="block text-lg font-medium text-stone-900">Collections</a>
          <a href="#" className="block text-lg font-medium text-stone-900">New Arrivals</a>
          <a href="#" className="block text-lg font-medium text-stone-900">Unstitched</a>
          <a href="#" className="block text-lg font-medium text-stone-900">Ready-to-Wear</a>
        </div>
      </div>
    </nav>
  );
}
