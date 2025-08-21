import { useState } from 'react';
import { X, Heart, ShoppingCart, Star, Eye } from 'lucide-react';
import { Button } from '../common/Button';
import type { Category } from '../../types/index';

interface ProductPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  productData: {
    name: string;
    description: string;
    price: number; // in paise
    originalPrice?: number; // in paise
    categoryId: string;
    offerId?: string;
    images: string[];
    stock: number;
  };
  categories: Category[];
  loading?: boolean;
  confirmText?: string;
  title?: string;
}

export function ProductPreviewModal({
  isOpen,
  onClose,
  onConfirm,
  productData,
  categories,
  loading = false,
  confirmText = 'Create Product',
  title = 'Product Preview'
}: ProductPreviewModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!isOpen) return null;

  // Find category details
  const category = categories.find(c => c.id === productData.categoryId);

  // Format price function
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price / 100); // Convert from paise to dollars
  };

  // Calculate discount
  const calculateDiscount = () => {
    if (productData.originalPrice && productData.originalPrice > productData.price) {
      const discount = ((productData.originalPrice - productData.price) / productData.originalPrice) * 100;
      return Math.round(discount);
    }
    return 0;
  };

  const discount = calculateDiscount();

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        {/* Background overlay */}
        <div 
          className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
          onClick={onClose}
        />

        {/* Center the modal */}
        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">
          &#8203;
        </span>

        {/* Modal panel */}
        <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full">
          {/* Modal Header */}
          <div className="bg-white px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg leading-6 font-medium text-gray-900">
                {title}
              </h3>
              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Modal Body - Product Card Preview */}
          <div className="bg-gray-50 px-6 py-8">
            <div className="max-w-sm mx-auto">
              <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                {/* Product Image */}
                <div className="relative aspect-square overflow-hidden">
                  {productData.images.length > 0 ? (
                    <img
                      src={productData.images[currentImageIndex]}
                      alt={productData.name}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = 'https://via.placeholder.com/400x400?text=No+Image';
                      }}
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                      <span className="text-gray-400">No Image</span>
                    </div>
                  )}
                  
                  {/* Image Navigation */}
                  {productData.images.length > 1 && (
                    <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
                      {productData.images.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentImageIndex(index)}
                          className={`w-2 h-2 rounded-full ${
                            index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                          }`}
                        />
                      ))}
                    </div>
                  )}

                  {/* Discount Badge */}
                  {discount > 0 && (
                    <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                      -{discount}%
                    </div>
                  )}

                  {/* Quick Actions */}
                  <div className="absolute top-2 right-2 flex flex-col space-y-2">
                    <button className="p-2 bg-white text-gray-600 hover:text-red-500 rounded-full shadow-md transition-colors">
                      <Heart className="h-4 w-4" />
                    </button>
                    
                    <button className="p-2 bg-white text-gray-600 hover:text-blue-600 rounded-full shadow-md transition-colors">
                      <Eye className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-4">
                  {/* Category */}
                  {category && (
                    <div className="text-xs text-blue-600 font-medium mb-1">
                      {category.name}
                    </div>
                  )}

                  {/* Product Name */}
                  <div className="text-lg font-semibold text-gray-900 mb-2 truncate" title={productData.name}>
                    {productData.name}
                  </div>

                  {/* Rating */}
                  <div className="flex items-center mb-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, index) => (
                        <Star
                          key={index}
                          className="h-4 w-4 text-gray-300"
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600 ml-2">
                      (0)
                    </span>
                  </div>

                  {/* Price */}
                  <div className="flex items-center mb-3">
                    <span className="text-xl font-bold text-gray-900">
                      {formatPrice(productData.price)}
                    </span>
                    {productData.originalPrice && productData.originalPrice > productData.price && (
                      <span className="text-sm text-gray-500 line-through ml-2">
                        {formatPrice(productData.originalPrice)}
                      </span>
                    )}
                  </div>

                  {/* Stock Status */}
                  <div className="text-sm text-gray-600 mb-3">
                    {productData.stock > 0 ? (
                      <span className="text-green-600">In Stock ({productData.stock})</span>
                    ) : (
                      <span className="text-red-600">Out of Stock</span>
                    )}
                  </div>

                  {/* Add to Cart Button */}
                  <Button
                    disabled={productData.stock === 0}
                    className="w-full"
                    size="sm"
                  >
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Add to Cart
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="bg-white px-6 py-4 border-t border-gray-200">
            <div className="flex items-center justify-end space-x-4">
              <Button
                variant="outline"
                onClick={onClose}
                disabled={loading}
              >
                Cancel
              </Button>
              <Button
                onClick={onConfirm}
                isLoading={loading}
                disabled={loading}
              >
                {confirmText}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
