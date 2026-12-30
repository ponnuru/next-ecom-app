import { CartIcon } from './Cart/CartIcon';

export function Header() {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-blue-600">🛒</span>
            <h1 className="text-2xl font-bold text-gray-800">EcomStore</h1>
          </div>
          <nav className="hidden md:flex gap-8 items-center">
            <a href="/" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Home
            </a>
            <a href="/products" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Products
            </a>
            <CartIcon />
          </nav>
          <div className="md:hidden">
            <CartIcon />
          </div>
        </div>
      </div>
    </header>
  );
}
