import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Tag, Calendar, ArrowRight, Star } from 'lucide-react';
import { getOffers, getProducts } from '../../services/mockData';
import type { Offer, Product } from '../../types/index';


export function OffersPage() {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const allOffers = getOffers().filter(offer => offer.isActive);
    const allProducts = getProducts();
    setOffers(allOffers);
    setProducts(allProducts);
  }, []);

  const getProductsWithOffer = (offerId: string) => {
    return products.filter(product => product.offerId === offerId);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const isOfferActive = (offer: Offer) => {
    const now = new Date();
    const startDate = new Date(offer.startDate);
    const endDate = new Date(offer.endDate);
    return now >= startDate && now <= endDate;
  };

  const getDaysRemaining = (endDate: string) => {
    const now = new Date();
    const end = new Date(endDate);
    const diffTime = end.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Special Offers & Deals
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover amazing discounts and special offers on our best products. 
            Don't miss out on these limited-time deals!
          </p>
        </div>

        {/* Offers Grid */}
        <div className="space-y-12">
          {offers.map((offer) => {
            const offerProducts = getProductsWithOffer(offer.id);
            const daysRemaining = getDaysRemaining(offer.endDate);
            const isActive = isOfferActive(offer);

            if (offerProducts.length === 0) return null;

            return (
              <div key={offer.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                {/* Offer Header */}
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <Tag className="h-6 w-6" />
                        <span className="text-2xl font-bold">
                          {offer.discountPercentage}% OFF
                        </span>
                      </div>
                      <h2 className="text-xl font-semibold mb-2">{offer.title}</h2>
                      <p className="text-blue-100 mb-4">{offer.description}</p>
                      
                      <div className="flex items-center space-x-6 text-sm">
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4" />
                          <span>Valid until {formatDate(offer.endDate)}</span>
                        </div>
                        
                        {daysRemaining > 0 && (
                          <div className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                            {daysRemaining} days left
                          </div>
                        )}
                        
                        {!isActive && (
                          <div className="bg-yellow-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                            Coming Soon
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-4xl font-bold text-yellow-300">
                        {offer.discountPercentage}%
                      </div>
                      <div className="text-blue-100 text-sm">Discount</div>
                    </div>
                  </div>
                </div>

                {/* Products in this offer */}
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Products in this offer ({offerProducts.length})
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {offerProducts.map((product) => (
                      <div key={product.id} className="bg-gray-50 rounded-lg p-4">
                        <div className="relative mb-3">
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-full h-48 object-cover rounded"
                          />
                          <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                            -{offer.discountPercentage}%
                          </div>
                        </div>
                        
                        <h4 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                          {product.name}
                        </h4>
                        
                        <div className="flex items-center mb-2">
                          <div className="flex items-center">
                            {[...Array(5)].map((_, index) => (
                              <Star
                                key={index}
                                className={`h-4 w-4 ${
                                  index < Math.floor(product.rating)
                                    ? 'text-yellow-400 fill-current'
                                    : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-sm text-gray-600 ml-2">
                            ({product.reviews})
                          </span>
                        </div>
                        
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-2">
                            <span className="text-lg font-bold text-gray-900">
                              ₹{product.price}
                            </span>
                            {product.originalPrice && (
                              <span className="text-sm text-gray-500 line-through">
                                ₹{product.originalPrice}
                              </span>
                            )}
                          </div>
                        </div>
                        
                        <Link
                          to={`/product/${product.id}`}
                          className="w-full bg-blue-600 text-white text-center py-2 rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center justify-center"
                        >
                          View Details
                          <ArrowRight className="h-4 w-4 ml-2" />
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* No Offers Message */}
        {offers.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Tag className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No active offers</h3>
            <p className="text-gray-600 mb-6">
              Check back later for amazing deals and discounts!
            </p>
            <Link
              to="/products"
              className="inline-flex items-center bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Browse Products
              <ArrowRight className="h-4 w-4 ml-2" />
            </Link>
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-blue-600 text-white rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-4">
              Want to stay updated on offers?
            </h2>
            <p className="text-blue-100 mb-6">
              Subscribe to our newsletter and be the first to know about new deals and discounts!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
              <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
