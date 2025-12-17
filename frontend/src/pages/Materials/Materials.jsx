import { useEffect, useState } from 'react';
import { Plus, Edit, Trash2, TestTube, AlertTriangle, Search } from 'lucide-react';
import api from '../../services/api';
import Modal from '../../components/common/Modal';
import ConfirmDialog from '../../components/common/ConfirmDialog';

const Materials = () => {
    const [materials, setMaterials] = useState([]);
    const [filteredMaterials, setFilteredMaterials] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [stockFilter, setStockFilter] = useState('all');
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [selectedMaterial, setSelectedMaterial] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        code: '',
        unit: '',
        stock_quantity: 0,
        min_stock_level: 0,
    });

    useEffect(() => {
        fetchMaterials();
    }, []);

    useEffect(() => {
        filterMaterials();
    }, [materials, searchTerm, stockFilter]);

    const fetchMaterials = async () => {
        try {
            const response = await api.get('/materials');
            setMaterials(response.data);
        } catch (error) {
            console.error('Error fetching materials:', error);
        } finally {
            setLoading(false);
        }
    };

    const isLowStock = (material) => {
        return parseFloat(material.stock_quantity) < parseFloat(material.min_stock_level);
    };

    const filterMaterials = () => {
        let filtered = materials;

        // Search filter
        if (searchTerm) {
            filtered = filtered.filter(
                (material) =>
                    material.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    material.code.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        // Stock status filter
        if (stockFilter === 'low') {
            filtered = filtered.filter((material) => isLowStock(material));
        } else if (stockFilter === 'normal') {
            filtered = filtered.filter((material) => !isLowStock(material));
        }

        setFilteredMaterials(filtered);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (selectedMaterial) {
                await api.put(`/materials/${selectedMaterial.id}`, formData);
            } else {
                await api.post('/materials', formData);
            }
            setIsModalOpen(false);
            resetForm();
            fetchMaterials();
        } catch (error) {
            console.error('Error saving material:', error);
            alert(error.response?.data?.message || 'Failed to save material');
        }
    };

    const handleEdit = (material) => {
        setSelectedMaterial(material);
        setFormData({
            name: material.name,
            code: material.code,
            unit: material.unit,
            stock_quantity: parseFloat(material.stock_quantity),
            min_stock_level: parseFloat(material.min_stock_level),
        });
        setIsModalOpen(true);
    };

    const handleDelete = async () => {
        try {
            await api.delete(`/materials/${selectedMaterial.id}`);
            fetchMaterials();
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to delete material');
        }
    };

    const resetForm = () => {
        setSelectedMaterial(null);
        setFormData({
            name: '',
            code: '',
            unit: '',
            stock_quantity: 0,
            min_stock_level: 0,
        });
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-96">
                <div className="animate-pulse text-gray-400">Loading materials...</div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Materials Inventory</h1>
                    <p className="text-gray-600 mt-1">Manage raw materials and track stock levels</p>
                </div>
                <button
                    onClick={() => {
                        resetForm();
                        setIsModalOpen(true);
                    }}
                    className="btn-primary flex items-center space-x-2"
                >
                    <Plus className="w-5 h-5" />
                    <span>Add Material</span>
                </button>
            </div>

            {/* Filters */}
            <div className="card-gradient">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search by name or code..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-11 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                        />
                    </div>
                    <div>
                        <select
                            value={stockFilter}
                            onChange={(e) => setStockFilter(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                        >
                            <option value="all">All Stock Levels</option>
                            <option value="low">Low Stock Only</option>
                            <option value="normal">Normal Stock Only</option>
                        </select>
                    </div>
                </div>
                <div className="mt-3 text-sm text-gray-600">
                    Showing {filteredMaterials.length} of {materials.length} materials
                </div>
            </div>

            <div className="card-gradient overflow-hidden">
                <div className="overflow-x-auto">
                    <table>
                        <thead>
                            <tr>
                                <th>Code</th>
                                <th>Material Name</th>
                                <th>Unit</th>
                                <th>Stock Quantity</th>
                                <th>Min Stock Level</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredMaterials.map((material) => (
                                <tr key={material.id} className={isLowStock(material) ? 'bg-red-50' : ''}>
                                    <td className="font-semibold text-primary-600">{material.code}</td>
                                    <td>{material.name}</td>
                                    <td className="uppercase">{material.unit}</td>
                                    <td className="font-semibold">
                                        {parseFloat(material.stock_quantity).toFixed(2)}
                                    </td>
                                    <td>{parseFloat(material.min_stock_level).toFixed(2)}</td>
                                    <td>
                                        {isLowStock(material) ? (
                                            <span className="inline-flex items-center text-red-600">
                                                <AlertTriangle className="w-4 h-4 mr-1" />
                                                Low Stock
                                            </span>
                                        ) : (
                                            <span className="text-green-600 font-medium">Normal</span>
                                        )}
                                    </td>
                                    <td>
                                        <div className="flex items-center space-x-2">
                                            <button
                                                onClick={() => handleEdit(material)}
                                                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                                title="Edit"
                                            >
                                                <Edit className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => {
                                                    setSelectedMaterial(material);
                                                    setIsDeleteDialogOpen(true);
                                                }}
                                                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                title="Delete"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {filteredMaterials.length === 0 && (
                    <div className="text-center py-12">
                        <TestTube className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-400">
                            {searchTerm || stockFilter !== 'all'
                                ? 'No materials match your filters'
                                : 'No materials found. Add your first material!'}
                        </p>
                    </div>
                )}
            </div>

            {/* Material Form Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    resetForm();
                }}
                title={selectedMaterial ? 'Edit Material' : 'Add New Material'}
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Material Name *
                            </label>
                            <input
                                type="text"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Material Code *
                            </label>
                            <input
                                type="text"
                                value={formData.code}
                                onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Unit *
                            </label>
                            <input
                                type="text"
                                value={formData.unit}
                                onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                                required
                                placeholder="kg, liters, pieces"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Stock Quantity *
                            </label>
                            <input
                                type="number"
                                step="0.01"
                                value={formData.stock_quantity}
                                onChange={(e) =>
                                    setFormData({ ...formData, stock_quantity: parseFloat(e.target.value) })
                                }
                                required
                                min="0"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Min Stock Level *
                            </label>
                            <input
                                type="number"
                                step="0.01"
                                value={formData.min_stock_level}
                                onChange={(e) =>
                                    setFormData({ ...formData, min_stock_level: parseFloat(e.target.value) })
                                }
                                required
                                min="0"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                            />
                        </div>
                    </div>

                    <div className="flex justify-end space-x-3 pt-4">
                        <button
                            type="button"
                            onClick={() => {
                                setIsModalOpen(false);
                                resetForm();
                            }}
                            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                            Cancel
                        </button>
                        <button type="submit" className="btn-primary">
                            {selectedMaterial ? 'Update Material' : 'Create Material'}
                        </button>
                    </div>
                </form>
            </Modal>

            {/* Delete Confirmation */}
            <ConfirmDialog
                isOpen={isDeleteDialogOpen}
                onClose={() => setIsDeleteDialogOpen(false)}
                onConfirm={handleDelete}
                title="Delete Material"
                message={`Are you sure you want to delete "${selectedMaterial?.name}"? This action cannot be undone.`}
            />
        </div>
    );
};

export default Materials;
