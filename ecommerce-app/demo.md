# Demo Guide - Ashline E-commerce Data Management

This guide demonstrates how to test and use the comprehensive data management system.

## Quick Start

### 1. Start the JSON Server Backend

```bash
# Terminal 1: Start the backend
npm run server

# You should see:
# json-server started on http://localhost:3001
# Watching db.json for changes
```

### 2. Start the Frontend

```bash
# Terminal 2: Start the frontend
npm run dev

# You should see:
# Local: http://localhost:5173/
```

### 3. Test the System

Open http://localhost:5173 in your browser and test:

- **Browse Products**: Navigate to `/products`
- **View Categories**: Check the category filtering
- **Search Products**: Use the search functionality
- **Add to Cart**: Test shopping cart features
- **Admin Panel**: Login with admin credentials

## Testing Data Management

### Test JSON Server API

You can test the API directly using curl or a tool like Postman:

```bash
# Get all products
curl http://localhost:3001/products

# Get a specific product
curl http://localhost:3001/products/1

# Get products by category
curl http://localhost:3001/products?categoryId=1

# Search products
curl "http://localhost:3001/products?q=wireless"

# Get all categories
curl http://localhost:3001/categories

# Get all offers
curl http://localhost:3001/offers
```

### Test Local Storage Mode

To test local storage mode:

1. **Stop the JSON server** (Ctrl+C in terminal 1)
2. **Set environment variable**:
   ```bash
   # Windows
   set VITE_USE_LOCAL_STORAGE=true
   
   # macOS/Linux
   export VITE_USE_LOCAL_STORAGE=true
   ```
3. **Restart the frontend**:
   ```bash
   npm run dev
   ```

The app will now use local storage instead of the API.

## Data Flow Examples

### 1. Product Management

```typescript
// In any component
import { useData } from '../context/DataContext';

function ProductManager() {
  const { 
    products, 
    loading, 
    createProduct, 
    updateProduct, 
    deleteProduct 
  } = useData();

  const handleCreate = async () => {
    const newProduct = await createProduct({
      name: "New Product",
      description: "Product description",
      price: 99.99,
      categoryId: "1",
      images: ["image1.jpg"],
      stock: 10,
      rating: 0,
      reviews: 0
    });
    console.log('Created:', newProduct);
  };

  const handleUpdate = async (id: string) => {
    const updated = await updateProduct(id, { price: 89.99 });
    console.log('Updated:', updated);
  };

  const handleDelete = async (id: string) => {
    await deleteProduct(id);
    console.log('Deleted product:', id);
  };

  return (
    <div>
      {loading ? <div>Loading...</div> : (
        <div>
          <button onClick={handleCreate}>Create Product</button>
          {products.map(product => (
            <div key={product.id}>
              {product.name} - ${product.price}
              <button onClick={() => handleUpdate(product.id)}>Edit</button>
              <button onClick={() => handleDelete(product.id)}>Delete</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
```

### 2. Cart Management

```typescript
import { useCart } from '../hooks/useCart';

function ShoppingCart() {
  const { 
    items, 
    totalItems, 
    totalAmount, 
    addToCart, 
    removeFromCart, 
    updateQuantity 
  } = useCart();

  return (
    <div>
      <h2>Cart ({totalItems} items)</h2>
      <p>Total: ${totalAmount.toFixed(2)}</p>
      
      {items.map(item => (
        <div key={item.productId}>
          <h3>{item.product.name}</h3>
          <p>Quantity: {item.quantity}</p>
          <p>Price: ${item.product.price}</p>
          
          <button onClick={() => updateQuantity(item.productId, item.quantity + 1)}>
            +
          </button>
          <button onClick={() => updateQuantity(item.productId, item.quantity - 1)}>
            -
          </button>
          <button onClick={() => removeFromCart(item.productId)}>
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}
```

### 3. Search Functionality

```typescript
import { useSearch } from '../hooks/useSearch';

function SearchComponent() {
  const { 
    query, 
    setQuery, 
    results, 
    isLoading, 
    error, 
    hasResults 
  } = useSearch(500); // 500ms debounce

  return (
    <div>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search products..."
        className="w-full p-2 border rounded"
      />
      
      {isLoading && <div>Searching...</div>}
      {error && <div className="text-red-500">Error: {error}</div>}
      
      {hasResults && (
        <div className="mt-4">
          <h3>Search Results ({results.length})</h3>
          {results.map(product => (
            <div key={product.id} className="p-2 border-b">
              {product.name} - ${product.price}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
```

## Admin Panel Testing

### 1. Login as Admin

- Navigate to `/login`
- Use credentials: `admin@ashline.com` / `admin123`
- Click "Admin" in navigation

### 2. Test CRUD Operations

**Products:**
- View all products
- Add new product
- Edit existing product
- Delete product

**Categories:**
- View all categories
- Create new category
- Update category
- Delete category

**Offers:**
- View all offers
- Create new offer
- Set offer dates and discount
- Assign products to offers

**Orders:**
- View all orders
- Update order status
- Track order progress

## Data Persistence Testing

### 1. JSON Server Persistence

1. Start the server: `npm run server`
2. Make changes in the admin panel
3. Check `db.json` file - data should be updated
4. Restart the server - data should persist
5. Test API endpoints - changes should be reflected

### 2. Local Storage Persistence

1. Set `VITE_USE_LOCAL_STORAGE=true`
2. Make changes in the app
3. Refresh the page - data should persist
4. Open browser dev tools → Application → Local Storage
5. Check the stored data

## Performance Testing

### 1. Large Dataset

1. Add many products (100+)
2. Test search performance
3. Test filtering performance
4. Monitor memory usage

### 2. Network Simulation

1. Use browser dev tools → Network tab
2. Set slow 3G to simulate slow connections
3. Test loading states
4. Test error handling

## Troubleshooting

### Common Issues

**JSON Server not starting:**
```bash
# Check if port 3001 is available
netstat -an | grep 3001

# Kill process using port 3001
npx kill-port 3001
```

**Data not loading:**
- Check browser console for errors
- Verify API endpoints are accessible
- Check environment variables

**Local storage not working:**
- Verify `VITE_USE_LOCAL_STORAGE=true`
- Check browser dev tools → Application → Local Storage
- Clear browser cache

**Build errors:**
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install

# Check TypeScript
npm run build
```

## Next Steps

1. **Customize Data Models**: Modify types in `src/types/index.ts`
2. **Add New API Endpoints**: Extend `src/services/api.ts`
3. **Create New Hooks**: Add custom hooks in `src/hooks/`
4. **Enhance UI Components**: Improve components with new data
5. **Add Real Backend**: Replace json-server with production API

## Support

For issues or questions:
1. Check browser console for errors
2. Verify environment configuration
3. Test API endpoints directly
4. Check the README.md for setup instructions
5. Open an issue in the repository
