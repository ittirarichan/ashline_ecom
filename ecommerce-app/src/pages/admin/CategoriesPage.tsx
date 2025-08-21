import * as React from 'react';
import { Link } from 'react-router-dom';
import { Tag, Plus, Search, Edit, Trash2, Package } from 'lucide-react';
import { getCategories, getProducts } from '../../services/mockData';
import { useData } from '../../context/DataContext';
import { ConfirmationDialog } from '../../components/common/ConfirmationDialog';
import toast from 'react-hot-toast';

export function CategoriesPage() {
  const { deleteCategory } = useData();
  const [categories] = React.useState(getCategories());
  const [products] = React.useState(getProducts());
  const [searchTerm, setSearchTerm] = React.useState('');
  const [deleteConfirm, setDeleteConfirm] = React.useState<{
    isOpen: boolean;
    categoryId: string;
    categoryName: string;
  }>({
    isOpen: false,
    categoryId: '',
    categoryName: ''
  });

  const filteredCategories = categories.filter(category =>
    category.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getProductCount = (categoryId: string) => {
    return products.filter(product => product.categoryId === categoryId).length;
  };

  const handleDeleteClick = (categoryId: string, categoryName: string) => {
    setDeleteConfirm({
      isOpen: true,
      categoryId,
      categoryName
    });
  };

  const handleDeleteConfirm = async () => {
    try {
      await deleteCategory(deleteConfirm.categoryId);
      toast.success('Category deleted successfully!');
      // Refresh the page or update the categories list
      window.location.reload();
    } catch (error) {
      console.error('Error deleting category:', error);
      toast.error('Failed to delete category');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Categories Management</h1>
          <p className="text-gray-600">Organize your products with categories</p>
        </div>
        <Link
          to="/admin/categories/new"
          className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Category
        </Link>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search categories..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
          />
        </div>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCategories.map((category) => (
          <div key={category.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-green-100 p-3 rounded-lg">
                <Tag className="h-6 w-6 text-green-600" />
              </div>
              <div className="flex items-center space-x-2">
                <Link
                  to={`/admin/categories/${category.id}/edit`}
                  className="text-blue-600 hover:text-blue-900 p-1"
                  title="Edit"
                >
                  <Edit className="h-4 w-4" />
                </Link>
                <button
                  onClick={() => handleDeleteClick(category.id, category.name)}
                  className="text-red-600 hover:text-red-900 p-1"
                  title="Delete"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
            
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{category.name}</h3>
            <p className="text-gray-600 text-sm mb-4">{category.description}</p>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <Package className="h-4 w-4" />
                <span>{getProductCount(category.id)} products</span>
              </div>
              <Link
                to={`/admin/products?category=${category.name}`}
                className="text-green-600 hover:text-green-700 text-sm font-medium"
              >
                View Products →
              </Link>
            </div>
          </div>
        ))}
      </div>

      {filteredCategories.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <Tag className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No categories found</h3>
          <p className="text-gray-500">Try adjusting your search criteria or create a new category.</p>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      <ConfirmationDialog
        isOpen={deleteConfirm.isOpen}
        onClose={() => setDeleteConfirm({ isOpen: false, categoryId: '', categoryName: '' })}
        onConfirm={handleDeleteConfirm}
        title="Delete Category"
        message={`Are you sure you want to delete "${deleteConfirm.categoryName}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        type="danger"
      />
    </div>
  );
}
