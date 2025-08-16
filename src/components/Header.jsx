import React, { useState } from 'react';
import { Search, User, ShoppingCart, Menu, X } from 'lucide-react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { useAuth } from '../contexts/AuthContext';
import { AuthModal } from './AuthModal';

export const Header = ({ searchTerm, onSearchChange }) => {
  const { user, logout } = useAuth();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
  };

  return (
    <>
      <header className="bg-white border-b-2 border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Company Name */}
          <div className="text-center py-4 border-b border-gray-300">
            <h1 className="text-3xl font-bold text-black">ShopMart</h1>
            <p className="text-sm text-gray-600 mt-1">Your Ultimate Shopping Destination</p>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between h-16">
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-black hover:text-gray-600 transition-colors font-medium">
                Home
              </a>
              <a href="#" className="text-black hover:text-gray-600 transition-colors font-medium">
                Products
              </a>
              <a href="#" className="text-black hover:text-gray-600 transition-colors font-medium">
                Categories
              </a>
              <a href="#" className="text-black hover:text-gray-600 transition-colors font-medium">
                About
              </a>
              <a href="#" className="text-black hover:text-gray-600 transition-colors font-medium">
                Contact
              </a>
            </nav>

            {/* Desktop Search & User Actions */}
            <div className="hidden md:flex items-center space-x-4">
              <form onSubmit={handleSearch} className="flex">
                <Input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => onSearchChange(e.target.value)}
                  className="w-64 rounded-r-none border-r-0"
                />
                <Button
                  type="submit"
                  variant="primary"
                  className="rounded-l-none"
                >
                  <Search className="w-4 h-4" />
                </Button>
              </form>

              <div className="flex items-center space-x-2">
                {user ? (
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-black">Welcome, {user.name.firstname}!</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={logout}
                      className="text-black hover:bg-gray-100"
                    >
                      Logout
                    </Button>
                  </div>
                ) : (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsAuthModalOpen(true)}
                    className="text-black hover:bg-gray-100"
                  >
                    <User className="w-4 h-4 mr-1" />
                    Sign In
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-black hover:bg-gray-100"
                >
                  <ShoppingCart className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-black hover:bg-gray-100"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </Button>
            </div>
          </div>

          {/* Mobile Search */}
          <div className="md:hidden pb-4">
            <form onSubmit={handleSearch} className="flex">
              <Input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                className="flex-1 rounded-r-none border-r-0"
              />
              <Button
                type="submit"
                variant="primary"
                className="rounded-l-none"
              >
                <Search className="w-4 h-4" />
              </Button>
            </form>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-gray-50 border-t border-gray-300">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#" className="block px-3 py-2 hover:bg-gray-100 rounded-md text-black">
                Home
              </a>
              <a href="#" className="block px-3 py-2 hover:bg-gray-100 rounded-md text-black">
                Products
              </a>
              <a href="#" className="block px-3 py-2 hover:bg-gray-100 rounded-md text-black">
                Categories
              </a>
              <a href="#" className="block px-3 py-2 hover:bg-gray-100 rounded-md text-black">
                About
              </a>
              <a href="#" className="block px-3 py-2 hover:bg-gray-100 rounded-md text-black">
                Contact
              </a>
              <div className="border-t border-gray-300 pt-2">
                {user ? (
                  <div className="px-3 py-2">
                    <p className="text-sm mb-2 text-black">Welcome, {user.name.firstname}!</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={logout}
                      className="text-black hover:bg-gray-100"
                    >
                      Logout
                    </Button>
                  </div>
                ) : (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsAuthModalOpen(true)}
                    className="mx-3 text-black hover:bg-gray-100"
                  >
                    <User className="w-4 h-4 mr-1" />
                    Sign In
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />
    </>
  );
};