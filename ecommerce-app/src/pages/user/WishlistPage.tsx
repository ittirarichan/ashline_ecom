import { useWishlist } from '../../context/WishlistContext';
import { ProductCard } from '../../components/product/ProductCard';

export default function WishlistPage() {
  const { wishlistItems } = useWishlist();

  // Filter out invalid items
  const validItems = wishlistItems.filter(item => item?.product?.id);

  if (validItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold mb-4">Your Wishlist</h1>
        <p className="text-gray-600">Your wishlist is empty</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-48 py-8 ">
      <h1 className="text-2xl font-bold mb-6">Your Wishlist ({validItems.length} items)</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {validItems.map((item) => (
          <ProductCard key={item.productId} product={item.product} />
        ))}
      </div>
    </div>
  );
}
