import * as React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Plus, Search, Filter, Edit, Trash2, Eye, Percent, Users } from 'lucide-react';
import { getOffers } from '../../services/mockData';
import { useData } from '../../context/DataContext';
import { ConfirmationDialog } from '../../components/common/ConfirmationDialog';
import toast from 'react-hot-toast';

export function OffersPage() {
  const { deleteOffer } = useData();
  const [offers] = React.useState(getOffers());
  const [deleteConfirm, setDeleteConfirm] = React.useState<{
    isOpen: boolean;
    offerId: string;
    offerTitle: string;
  }>({
    isOpen: false,
    offerId: '',
    offerTitle: ''
  });

  const [searchTerm, setSearchTerm] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState('all');

  const filteredOffers = offers.filter(offer => {
    const matchesSearch = offer.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         offer.description.toLowerCase().includes(searchTerm.toLowerCase());
    const offerStatus = offer.isActive ? 'active' : 'inactive';
    const matchesStatus = statusFilter === 'all' || offerStatus === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleDeleteClick = (offerId: string, offerTitle: string) => {
    setDeleteConfirm({
      isOpen: true,
      offerId,
      offerTitle
    });
  };

  const handleDeleteConfirm = async () => {
    try {
      await deleteOffer(deleteConfirm.offerId);
      toast.success('Offer deleted successfully!');
      // Refresh the page or update the offers list
      window.location.reload();
    } catch (error) {
      console.error('Error deleting offer:', error);
      toast.error('Failed to delete offer');
    }
  };

  const getStatusColor = (isActive: boolean) => {
    return isActive
      ? 'bg-green-100 text-green-800'
      : 'bg-red-100 text-red-800';
  };

  const getDiscountText = (offer: any) => {
    return `${offer.discountPercentage}% OFF`;
  };

  const isExpired = (endDate: string) => {
    return new Date(endDate) < new Date();
  };

  const totalOffers = offers.length;
  const activeOffers = offers.filter(offer => offer.isActive).length;
  const expiredOffers = offers.filter(offer => isExpired(offer.endDate)).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Offers Management</h1>
          <p className="text-gray-600">Create and manage promotional offers and discounts</p>
        </div>
        <Link
          to="/admin/offers/new"
          className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 bg-purple-600 text-white text-sm font-medium rounded-lg hover:bg-purple-700 transition-colors"
        >
          <Plus className="h-4 w-4 mr-2" />
          Create Offer
        </Link>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="bg-purple-100 p-3 rounded-lg">
              <TrendingUp className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Offers</p>
              <p className="text-2xl font-bold text-gray-900">{totalOffers}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="bg-green-100 p-3 rounded-lg">
              <Percent className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Active Offers</p>
              <p className="text-2xl font-bold text-gray-900">{activeOffers}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="bg-blue-100 p-3 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Expired Offers</p>
              <p className="text-2xl font-bold text-gray-900">{expiredOffers}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search offers by name or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              />
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
            >
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>
      </div>

      {/* Offers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredOffers.map((offer) => (
          <div key={offer.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-purple-100 p-3 rounded-lg">
                <TrendingUp className="h-6 w-6 text-purple-600" />
              </div>
              <div className="flex items-center space-x-2">
                <Link
                  to={`/admin/offers/${offer.id}/edit`}
                  className="text-blue-600 hover:text-blue-900 p-1"
                  title="Edit"
                >
                  <Edit className="h-4 w-4" />
                </Link>
                <button
                  onClick={() => handleDeleteClick(offer.id, offer.title)}
                  className="text-red-600 hover:text-red-900 p-1"
                  title="Delete"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
            
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{offer.title}</h3>
              <p className="text-gray-600 text-sm mb-3">{offer.description}</p>

              <div className="flex items-center justify-between mb-3">
                <span className="text-2xl font-bold text-purple-600">
                  {getDiscountText(offer)}
                </span>
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(offer.isActive)}`}>
                  {offer.isActive ? 'Active' : 'Inactive'}
                </span>
              </div>
            </div>
            
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-gray-500">Valid Period:</span>
                <div className="text-right">
                  <div className="text-gray-900">{new Date(offer.startDate).toLocaleDateString()}</div>
                  <div className="text-gray-500">to {new Date(offer.endDate).toLocaleDateString()}</div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-gray-500">Status:</span>
                <span className="text-gray-900">
                  {isExpired(offer.endDate) ? 'Expired' : offer.isActive ? 'Active' : 'Inactive'}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-gray-500">Created:</span>
                <span className="text-gray-900 text-xs">
                  {new Date(offer.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <Link
                  to={`/admin/offers/${offer.id}`}
                  className="text-purple-600 hover:text-purple-700 text-sm font-medium flex items-center"
                >
                  <Eye className="h-4 w-4 mr-1" />
                  View Details
                </Link>
                {isExpired(offer.endDate) && (
                  <span className="text-xs text-red-600 font-medium">Expired</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredOffers.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No offers found</h3>
          <p className="text-gray-500">Try adjusting your search or filter criteria, or create a new offer.</p>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      <ConfirmationDialog
        isOpen={deleteConfirm.isOpen}
        onClose={() => setDeleteConfirm({ isOpen: false, offerId: '', offerTitle: '' })}
        onConfirm={handleDeleteConfirm}
        title="Delete Offer"
        message={`Are you sure you want to delete "${deleteConfirm.offerTitle}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        type="danger"
      />
    </div>
  );
}
