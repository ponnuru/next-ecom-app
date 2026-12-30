# EcomStore - Next.js E-Commerce Application

A modern, fully-functional e-commerce application built with **Next.js 16**, **TypeScript**, **Tailwind CSS**, and powered by the **DummyJSON API**.

## 🚀 Features

- **Product Catalog**: Browse all products with real-time data from DummyJSON API
- **Product Details**: View detailed information about each product including images, ratings, and stock status
- **Search Functionality**: Search for products by name or keywords
- **Pagination**: Navigate through products with smart pagination
- **Responsive Design**: Fully responsive UI that works on mobile, tablet, and desktop
- **Fast Performance**: Optimized with Next.js App Router, ISR (Incremental Static Regeneration), and Image optimization
- **TypeScript**: Full type safety throughout the application
- **Skeleton Loading**: Beautiful skeleton loading states while data is being fetched
- **SEO Optimized**: Dynamic meta tags and structured data

## 📋 Project Structure

```
next-ecom-app/
├── app/
│   ├── layout.tsx              # Root layout with Header and Footer
│   ├── page.tsx                # Home page with featured products
│   ├── not-found.tsx           # 404 page
│   ├── products/
│   │   ├── page.tsx            # Products listing page with pagination
│   │   └── [id]/
│   │       └── page.tsx        # Individual product detail page
│   └── search/
│       └── page.tsx            # Search results page
├── components/
│   ├── Header.tsx              # Navigation header
│   ├── Footer.tsx              # Footer component
│   ├── ProductCard.tsx         # Product card component
│   ├── SearchBar.tsx           # Search input component
│   ├── Pagination.tsx          # Pagination controls
│   ├── Skeleton.tsx            # Loading skeleton components
│   └── index.ts                # Component exports
├── lib/
│   └── api.ts                  # DummyJSON API integration
├── public/                      # Static assets
└── package.json

```

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **API**: DummyJSON (https://dummyjson.com)
- **Image Optimization**: Next.js Image component
- **Package Manager**: npm

## 🌐 API Integration

The app uses the **DummyJSON API** for product data:

- `GET /products` - Get all products with pagination
- `GET /products/{id}` - Get specific product details
- `GET /products/search?q={query}` - Search products
- `GET /products/category/{category}` - Get products by category

All API calls are configured with **ISR (Incremental Static Regeneration)** with a 60-second revalidation interval for optimal performance.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

The application will automatically reload when you make changes.

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🎨 Pages & Routes

| Route | Description |
|-------|-------------|
| `/` | Home page with featured products and search |
| `/products` | Browse all products with pagination |
| `/products/:id` | Detailed view of a specific product |
| `/search?q=...` | Search results for a query |

## 🧩 Key Components

### ProductCard
Displays a product in card format with image, title, price, rating, and stock status.

### SearchBar
Input component for searching products - client-side navigation.

### Pagination
Smart pagination component that handles page navigation in the products listing.

### Header & Footer
Navigation header and footer with branding and links.

### Skeleton Loaders
Animated skeleton placeholders while data is loading.

## 🔧 Configuration

### Environment Variables

No environment variables required for basic setup. The app uses public DummyJSON API endpoints.

### Image Optimization

Next.js Image component is configured for automatic optimization:
- Lazy loading
- Responsive sizes
- Format optimization (WebP on supported browsers)

## 📱 Responsive Breakpoints

- **Mobile**: < 640px (1 column grid)
- **Tablet**: 640px - 1024px (2 column grid)
- **Desktop**: 1024px - 1280px (3 column grid)
- **Large Desktop**: > 1280px (4 column grid)

## 🎯 Performance Optimizations

- **ISR**: Products revalidate every 60 seconds
- **Image Optimization**: Using Next.js Image component
- **Code Splitting**: Route-based code splitting
- **Lazy Loading**: Images and components load on demand
- **Server Components**: Leveraging React Server Components for better performance

## 🔐 Security

- No sensitive data exposed
- API calls use Next.js built-in fetch with caching
- Input sanitization for search queries
- CSP headers ready (configure in next.config.ts)

## 🚀 Deployment

The app is ready to deploy on:

- **Vercel** (recommended - official Next.js platform)
- **Netlify**
- **Self-hosted Node.js servers**
- **Docker containers**

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

## 📝 Future Enhancements

- [ ] Shopping cart functionality
- [ ] User authentication
- [ ] Wishlist feature
- [ ] Product reviews and ratings
- [ ] Filter by category
- [ ] Price range filter
- [ ] Sort options (price, rating, etc.)
- [ ] Dark mode toggle
- [ ] Product comparison
- [ ] Related products
- [ ] Payment integration

## 🐛 Troubleshooting

### Images not loading
- Ensure internet connection for DummyJSON API
- Check browser console for CORS errors

### Slow pagination
- Clear browser cache
- Check network speed
- API might be rate limiting - wait a moment

### Search not working
- Ensure search query is not empty
- Check network tab in developer tools
- Verify DummyJSON API is accessible

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [DummyJSON API Docs](https://dummyjson.com)
- [Tailwind CSS](https://tailwindcss.com)
- [TypeScript](https://www.typescriptlang.org)

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 👨‍💻 Author

Built with ❤️ using Next.js 16

---

**Happy Coding!** 🚀
