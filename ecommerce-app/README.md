# Ashline E-commerce App

A modern, full-featured e-commerce application built with React, TypeScript, and Tailwind CSS.

## Features

- 🛍️ **Product Management**: Browse, search, and manage products with categories
- 🎯 **Offers & Discounts**: Dynamic pricing and promotional offers
- 🛒 **Shopping Cart**: Persistent cart with local storage
- ❤️ **Wishlist**: Save products for later
- 👥 **User Authentication**: Login/Register with role-based access
- 🏪 **Admin Dashboard**: Complete admin panel for store management
- 📱 **Responsive Design**: Mobile-first approach with Tailwind CSS
- 🔍 **Advanced Search**: Debounced search with real-time results
- ⭐ **Reviews & Ratings**: Product reviews system
- 📊 **Analytics**: Sales and performance tracking

## Data Management

This app provides **two data management approaches**:

### 1. JSON Server Backend (Recommended for Development)

A full REST API backend using json-server for realistic development experience.

**Features:**
- RESTful API endpoints
- Real-time data persistence
- CRUD operations for all entities
- Relationship handling
- Search and filtering

**Setup:**
```bash
# Start the JSON server
npm run server

# The API will be available at http://localhost:3001
```

**Available Endpoints:**
- `GET /products` - List all products
- `GET /products/:id` - Get product by ID
- `POST /products` - Create new product
- `PUT /products/:id` - Update product
- `DELETE /products/:id` - Delete product
- `GET /categories` - List all categories
- `GET /offers` - List all offers
- `GET /reviews` - List all reviews
- `GET /orders` - List all orders
- `GET /users` - List all users

### 2. Local Storage (Fallback)

Local storage-based data management for offline-first experience.

**Features:**
- No server required
- Instant data access
- Persistent across sessions
- Automatic data initialization

**Setup:**
```bash
# Set environment variable to use local storage
VITE_USE_LOCAL_STORAGE=true
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── admin/          # Admin-specific components
│   ├── auth/           # Authentication components
│   ├── common/         # Shared components
│   └── product/        # Product-related components
├── context/            # React Context providers
│   ├── AuthContext.tsx # Authentication state
│   ├── CartContext.tsx # Cart state
│   └── DataContext.tsx # Global data state
├── hooks/              # Custom React hooks
│   ├── useCart.ts      # Cart management
│   ├── useSearch.ts    # Search functionality
│   └── useWishlist.ts  # Wishlist management
├── pages/              # Page components
│   ├── admin/          # Admin pages
│   ├── auth/           # Authentication pages
│   └── user/           # User-facing pages
├── services/           # API and data services
│   ├── api.ts          # Main API service layer
│   └── mockData.ts     # Mock data for development
├── types/              # TypeScript type definitions
└── utils/              # Utility functions
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd ashline_ecom/ecommerce-app
```

2. **Install dependencies**
```bash
npm install
```

3. **Environment Configuration**

Create a `.env` file based on `env.example`:
```bash
# Copy the example file
cp env.example .env

# Edit the configuration
VITE_USE_LOCAL_STORAGE=false  # Set to true for local storage only
VITE_API_URL=http://localhost:3001
```

4. **Start the Development Server**

**Option A: With JSON Server (Recommended)**
```bash
# Terminal 1: Start the backend
npm run server

# Terminal 2: Start the frontend
npm run dev
```

**Option B: Local Storage Only**
```bash
# Set environment variable
VITE_USE_LOCAL_STORAGE=true

# Start the frontend
npm run dev
```

5. **Access the Application**

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001 (when using json-server)

## Data Models

### Product
```typescript
interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  categoryId: string;
  category?: Category;
  offerId?: string;
  offer?: Offer;
  images: string[];
  stock: number;
  rating: number;
  reviews: number;
  createdAt: string;
}
```

### Category
```typescript
interface Category {
  id: string;
  name: string;
  description?: string;
  image?: string;
  createdAt: string;
}
```

### Offer
```typescript
interface Offer {
  id: string;
  title: string;
  description: string;
  discountPercentage: number;
  startDate: string;
  endDate: string;
  isActive: boolean;
  createdAt: string;
}
```

## Usage Examples

### Using the Data Context

```typescript
import { useData } from '../context/DataContext';

function ProductList() {
  const { products, loading, error, fetchProducts } = useData();

  useEffect(() => {
    fetchProducts();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
```

### Using Cart Hook

```typescript
import { useCart } from '../hooks/useCart';

function ProductCard({ product }) {
  const { addToCart, isInCart } = useCart();

  return (
    <div>
      <h3>{product.name}</h3>
      <button 
        onClick={() => addToCart(product)}
        disabled={isInCart(product.id)}
      >
        {isInCart(product.id) ? 'In Cart' : 'Add to Cart'}
      </button>
    </div>
  );
}
```

### Using Search Hook

```typescript
import { useSearch } from '../hooks/useSearch';

function SearchBar() {
  const { query, setQuery, results, isLoading } = useSearch();

  return (
    <div>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search products..."
      />
      
      {isLoading && <div>Searching...</div>}
      
      {results.map(product => (
        <div key={product.id}>{product.name}</div>
      ))}
    </div>
  );
}
```

## Admin Access

**Default Admin Credentials:**
- Email: `admin@ashline.com`
- Password: `admin123`

**Default User Credentials:**
- Email: `user@ashline.com`
- Password: `user123`

## Available Scripts

- `npm run dev` - Start development server
- `npm run server` - Start JSON server backend
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Configuration Options

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_USE_LOCAL_STORAGE` | Use local storage instead of API | `false` |
| `VITE_API_URL` | JSON server URL | `http://localhost:3001` |
| `VITE_APP_NAME` | Application name | `Ashline E-commerce` |

### Feature Flags

| Feature | Description | Default |
|---------|-------------|---------|
| `VITE_ENABLE_SEARCH` | Enable search functionality | `true` |
| `VITE_ENABLE_REVIEWS` | Enable product reviews | `true` |
| `VITE_ENABLE_WISHLIST` | Enable wishlist feature | `true` |
| `VITE_ENABLE_OFFERS` | Enable offers and discounts | `true` |

## Data Persistence

### JSON Server
- Data is stored in `db.json`
- Automatic file watching and updates
- RESTful API endpoints
- Relationship support

### Local Storage
- Browser-based persistence
- Automatic data initialization
- No server required
- Instant data access

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For questions or support, please open an issue in the repository.
