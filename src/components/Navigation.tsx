import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingCart, Menu, X, MapPin, PhoneCall   } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/contexts/CartContext';
import { categories } from '@/data/restaurantData';
import { useAuth } from '@/contexts/AuthContext';
import { getCart } from '@/components/api/CartApi';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { getItemCount } = useCart();
  const location = useLocation();
  const itemCount = getItemCount();
  const auth = useAuth();
  const navigate = useNavigate();
  const [cartCount, setCartCount] = useState(0);
  const [contactOpen, setContactOpen] = useState(false);
  const [popupOpen, setPopupOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  useEffect(() => {
    const fetchCartCount = async () => {
      if (!auth.isAuthenticated) {
        setCartCount(0);
        return;
      }
      try {
        const response = await getCart();
        const items = response.data.cart || [];
        const count = items.reduce((sum, item) => sum + Number(item.quantity), 0);
        setCartCount(count);
      } catch {
        setCartCount(0);
      }
    };
    fetchCartCount();
    const interval = setInterval(fetchCartCount, 2000);
    return () => clearInterval(interval);
  }, [auth.isAuthenticated]);

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold font-amiri text-ladorf-800">لادورف</div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8 space-x-reverse">
            <Link 
              to="/" 
              className={`hover:text-ladorf-800 transition-colors ${location.pathname === '/' ? 'text-ladorf-800 font-semibold' : ''}`}
            >
              الرئيسية
            </Link>
            <Link 
              to="/about" 
              className={`hover:text-ladorf-800 transition-colors ${location.pathname === '/about' ? 'text-ladorf-800 font-semibold' : ''}`}
            >
              من نحن
            </Link>
            {/* {categories.map((category) => (
              <Link
                key={category.id}
                to={`/category/${category.id}`}
                className={`hover:text-ladorf-800 transition-colors ${location.pathname === `/category/${category.id}` ? 'text-ladorf-800 font-semibold' : ''}`}
              >
                {category.name}
              </Link>
            ))} */}
            <Link 
              to="/admin" 
              className={`hover:text-ladorf-800 transition-colors ${location.pathname === '/admin' ? 'text-ladorf-800 font-semibold' : ''}`}
            >
              لوحة التحكم
            </Link>
            {/* Dropdown menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm">استكشف</Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem
                  onClick={() => window.open('/assets/pdf24_converted (3).pdf', '_blank')}
                >
                  المنيو
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setContactOpen(true)}>
                  تواصل معنا
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Cart & Mobile Menu Button */}
          <div className="flex items-center space-x-4 space-x-reverse">
            <Link to="/cart">
              <Button variant="outline" size="sm" className="relative">
                <ShoppingCart className="h-4 w-4" />
                {cartCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                    {cartCount}
                  </Badge>
                )}
              </Button>
            </Link>
            {/* Auth Buttons */}
            {!auth.isAuthenticated ? (
              <>
                <Link to="/login">
                  <Button variant="ghost" size="sm">تسجيل الدخول</Button>
                </Link>
                <Link to="/register">
                  <Button variant="outline" size="sm">إنشاء حساب</Button>
                </Link>
              </>
            ) : (
              <>
                <span className="mx-2 text-ladorf-800 font-bold">{auth.user?.name}</span>
                <Button variant="destructive" size="sm" onClick={() => { auth.logout(); navigate('/'); }}>
                  تسجيل الخروج
                </Button>
              </>
            )}
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={toggleMenu}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t bg-white">
            <div className="flex flex-col space-y-3">
              <Link 
                to="/" 
                className={`block py-2 px-4 hover:bg-orange-50 rounded ${location.pathname === '/' ? 'text-ladorf-800 font-semibold bg-orange-50' : ''}`}
                onClick={() => setIsMenuOpen(false)}
              >
                الرئيسية
              </Link>
              <Link 
                to="/about" 
                className={`block py-2 px-4 hover:bg-orange-50 rounded ${location.pathname === '/about' ? 'text-ladorf-800 font-semibold bg-orange-50' : ''}`}
                onClick={() => setIsMenuOpen(false)}
              >
                من نحن
              </Link>
              {/* {categories.map((category) => (
                <Link
                  key={category.id}
                  to={`/category/${category.id}`}
                  className={`block py-2 px-4 hover:bg-orange-50 rounded ${location.pathname === `/category/${category.id}` ? 'text-ladorf-800 font-semibold bg-orange-50' : ''}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {category.name}
                </Link>
              ))} */}
              <Link 
                to="/admin" 
                className={`block py-2 px-4 hover:bg-orange-50 rounded ${location.pathname === '/admin' ? 'text-ladorf-800 font-semibold bg-orange-50' : ''}`}
                onClick={() => setIsMenuOpen(false)}
              >
                لوحة التحكم
              </Link>
            </div>
          </div>
        )}
      </div>
      {/* Dialog for contact */}
      <Dialog open={contactOpen} onOpenChange={setContactOpen}>
        <DialogContent className="text-center space-y-4">
          <div className="font-bold text-lg mb-2">تواصل معنا</div>
          <div className="flex items-start justify-center space-x-2 space-x-reverse">
            <MapPin className="h-5 w-5 text-ladorf-800 mt-1 flex-shrink-0" />
            <a
              href="https://maps.app.goo.gl/j1MZoCWf2xqyGrdc6"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 hover:text-ladorf-800 text-sm"
            >
              المنصورة – حي الجامعة – شارع الإيمان – متفرع من شارع جيهان
            </a>
          </div>
          <div className="flex items-center justify-center space-x-2 space-x-reverse">
            <PhoneCall className="h-5 w-5 text-ladorf-800" />
            <a
              href="https://wa.me/201020565509"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 hover:text-ladorf-800 text-base font-semibold"
              dir="ltr"
            >
              01020565509
            </a>
          </div>
          <div className="flex items-center justify-center space-x-2 space-x-reverse">
          <span>☎️ </span> 0402060267
          </div>
        </DialogContent>
      </Dialog>
      {/* Popup for third item */}
      <Popover open={popupOpen} onOpenChange={setPopupOpen}>
        <PopoverTrigger asChild>
          <span></span>
        </PopoverTrigger>
        <PopoverContent side="top" align="center" className="text-center">
          <div className="font-bold mb-2">عنصر ثالث</div>
          <div>محتوى مؤقت للبوب أب. يمكنك تحديده لاحقًا.</div>
          <Button variant="outline" size="sm" onClick={() => setPopupOpen(false)}>إغلاق</Button>
        </PopoverContent>
      </Popover>
    </nav>
  );
};

export default Navigation;
