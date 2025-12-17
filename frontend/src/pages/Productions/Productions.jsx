import { useEffect, useState } from 'react';
import { Plus, Edit, Trash2, Factory, X, Search } from 'lucide-react';
import api from '../../services/api';
import Modal from '../../components/common/Modal';
import ConfirmDialog from '../../components/common/ConfirmDialog';

const Productions = () => {
    const [productions, setProductions] = useState([]);
    const [filteredProductions, setFilteredProductions] = useState([]);
    const [products, setProducts] = useState([]);
    const [materials, setMaterials] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [selectedProduction, setSelectedProduction] = useState(null);
    const [formData, setFormData] = useState({
        product_id: '',
        batch_number: '',
        quantity: '',
        status: 'pending',
        started_at: '',
        completed_at: '',
    });
    const [consumptions, setConsumptions] = useState([]);

    useEffect(() => {
        fetchData();
    }, []);

    useEffect(() => {
        filterProductions();
    }, [productions, searchTerm, statusFilter]);

    const fetchData = async () => {
        try {
            const [productionsRes, productsRes, materialsRes] = await Promise.all([
                api.get('/productions'),
                api.get('/products'),
                api.get('/materials'),
            ]);
            setProductions(productionsRes.data);
            setProducts(productsRes.data);
            setMaterials(materialsRes.data);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    const filterProductions = () => {
        let filtered = productions;

        // Search filter
        if (searchTerm) {
            filtered = filtered.filter((production) => {
                const productName = getProductName(production.product_id).toLowerCase();
                const batchNumber = production.batch_number.toLowerCase();
                const search = searchTerm.toLowerCase();
                return productName.includes(search) || batchNumber.includes(search);
            });
        }

        // Status filter
        if (statusFilter !== 'all') {
            filtered = filtered.filter((production) => production.status === statusFilter);
        }

        setFilteredProductions(filtered);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (selectedProduction) {
                await api.put(`/productions/${selectedProduction.id}`, formData);
            } else {
                await api.post('/productions', formData);
            }
            setIsModalOpen(false);
            resetForm();
            fetchData();
        } catch (error) {
            console.error('Error saving production:', error);
            alert(error.response?.data?.message || 'Failed to save production');
        }
    };

    const handleEdit = (production) => {
        setSelectedProduction(production);
        setFormData({
            product_id: production.product_id || '',
            batch_number: production.batch_number,
            quantity: production.quantity,
            status: production.status,
            started_at: production.started_at
                ? new Date(production.started_at).toISOString().slice(0, 16)
                : '',
            completed_at: production.completed_at
                ? new Date(production.completed_at).toISOString().slice(0, 16)
                : '',
        });
        setConsumptions(production.material_consumptions || []);
        setIsModalOpen(true);
    };

    const handleDelete = async () => {
        try {
            await api.delete(`/productions/${selectedProduction.id}`);
            fetchData();
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to delete production');
        }
    };

    const resetForm = () => {
        setSelectedProduction(null);
        setFormData({
            product_id: '',
            batch_number: '',
            quantity: '',
            status: 'pending',
            started_at: '',
            completed_at: '',
        });
        setConsumptions([]);
    };

    const addConsumption = () => {
        setConsumptions([...consumptions, { material_id: '', quantity_used: '' }]);
    };

    const removeConsumption = (index) => {
        setConsumptions(consumptions.filter((_, i) => i !== index));
    };

    const updateConsumption = (index, field, value) => {
        const updated = [...consumptions];
        updated[index][field] = value;
        setConsumptions(updated);
    };

    const getStatusBadge = (status) => {
        const badges = {
            pending: 'badge-pending',
            in_progress: 'badge-in-progress',
            completed: 'badge-completed',
            cancelled: 'badge-cancelled',
        };
        return badges[status] || 'badge-pending';
    };

    const formatDate = (date) => {
        if (!date) return '-';
        return new Date(date).toLocaleDateString();
    };

    const getProductName = (productId) => {
        const product = products.find((p) => p.id === productId);
        return product ? product.name : 'Unknown Product';
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-96">
                <div className="animate-pulse text-gray-400">Loading productions...</div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Production Batches</h1>
                    <p className="text-gray-600 mt-1">Track and manage production batches</p>
                </div>
                <button
                    onClick={() => {
                        resetForm();
                        setIsModalOpen(true);
                    }}
                    className="btn-primary flex items-center space-x-2"
                >
                    <Plus className="w-5 h-5" />
                    <span>Add Production</span>
                </button>
            </div>

            {/* Filters */}
            <div className="card-gradient">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search by batch number or product..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-11 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                        />
                    </div>
                    <div>
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                        >
                            <option value="all">All Statuses</option>
                            <option value="pending">Pending</option>
                            <option value="in_progress">In Progress</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                        </select>
                    </div>
                </div>
                <div className="mt-3 text-sm text-gray-600">
                    Showing {filteredProductions.length} of {productions.length} productions
                </div>
            </div>

            <div className="card-gradient overflow-hidden">
                <div className="overflow-x-auto">
                    <table>
                        <thead>
                            <tr>
                                <th>Batch Number</th>
                                <th>Product</th>
                                <th>Quantity</th>
                                <th>Status</th>
                                <th>Started</th>
                                <th>Completed</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredProductions.map((production) => (
                                <tr key={production.id}>
                                    <td className="font-semibold text-primary-600">
                                        {production.batch_number}
                                    </td>
                                    <td>{getProductName(production.product_id)}</td>
                                    <td>{production.quantity.toLocaleString()}</td>
                                    <td>
                                        <span className={`badge ${getStatusBadge(production.status)}`}>
                                            {production.status.replace('_', ' ')}
                                        </span>
                                    </td>
                                    <td>{formatDate(production.started_at)}</td>
                                    <td>{formatDate(production.completed_at)}</td>
                                    <td>
                                        <div className="flex items-center space-x-2">
                                            <button
                                                onClick={() => handleEdit(production)}
                                                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                                title="Edit"
                                            >
                                                <Edit className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => {
                                                    setSelectedProduction(production);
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

                {filteredProductions.length === 0 && (
                    <div className="text-center py-12">
                        <Factory className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-400">
                            {searchTerm || statusFilter !== 'all'
                                ? 'No productions match your filters'
                                : 'No productions found. Start a new batch!'}
                        </p>
                    </div>
                )}
            </div>

            {/* Production Form Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    resetForm();
                }}
                title={selectedProduction ? 'Edit Production' : 'New Production Batch'}
                size="lg"
            >
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Product *
                            </label>
                            <select
                                value={formData.product_id}
                                onChange={(e) => setFormData({ ...formData, product_id: e.target.value })}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                            >
                                <option value="">Select Product</option>
                                {products.map((product) => (
                                    <option key={product.id} value={product.id}>
                                        {product.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Batch Number *
                            </label>
                            <input
                                type="text"
                                value={formData.batch_number}
                                onChange={(e) =>
                                    setFormData({ ...formData, batch_number: e.target.value })
                                }
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Quantity *
                            </label>
                            <input
                                type="number"
                                value={formData.quantity}
                                onChange={(e) =>
                                    setFormData({ ...formData, quantity: parseInt(e.target.value) })
                                }
                                required
                                min="1"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Status *
                            </label>
                            <select
                                value={formData.status}
                                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                            >
                                <option value="pending">Pending</option>
                                <option value="in_progress">In Progress</option>
                                <option value="completed">Completed</option>
                                <option value="cancelled">Cancelled</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Started At
                            </label>
                            <input
                                type="datetime-local"
                                value={formData.started_at}
                                onChange={(e) =>
                                    setFormData({ ...formData, started_at: e.target.value })
                                }
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Completed At
                            </label>
                            <input
                                type="datetime-local"
                                value={formData.completed_at}
                                onChange={(e) =>
                                    setFormData({ ...formData, completed_at: e.target.value })
                                }
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                            />
                        </div>
                    </div>

                    {/* Material Consumption Section */}
                    <div className="border-t pt-4">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-gray-800">
                                Material Consumption
                            </h3>
                            <button
                                type="button"
                                onClick={addConsumption}
                                className="text-sm btn-primary"
                            >
                                <Plus className="w-4 h-4 inline mr-1" />
                                Add Material
                            </button>
                        </div>

                        {consumptions.length > 0 && (
                            <div className="space-y-3">
                                {consumptions.map((consumption, index) => (
                                    <div key={index} className="flex items-center gap-3">
                                        <select
                                            value={consumption.material_id}
                                            onChange={(e) =>
                                                updateConsumption(index, 'material_id', e.target.value)
                                            }
                                            required
                                            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                                        >
                                            <option value="">Select Material</option>
                                            {materials.map((material) => (
                                                <option key={material.id} value={material.id}>
                                                    {material.name} ({material.unit})
                                                </option>
                                            ))}
                                        </select>
                                        <input
                                            type="number"
                                            step="0.01"
                                            value={consumption.quantity_used}
                                            onChange={(e) =>
                                                updateConsumption(index, 'quantity_used', e.target.value)
                                            }
                                            required
                                            placeholder="Quantity"
                                            className="w-32 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => removeConsumption(index)}
                                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                        >
                                            <X className="w-5 h-5" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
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
                            {selectedProduction ? 'Update Production' : 'Create Production'}
                        </button>
                    </div>
                </form>
            </Modal>

            {/* Delete Confirmation */}
            <ConfirmDialog
                isOpen={isDeleteDialogOpen}
                onClose={() => setIsDeleteDialogOpen(false)}
                onConfirm={handleDelete}
                title="Delete Production"
                message={`Are you sure you want to delete batch "${selectedProduction?.batch_number}"? This action cannot be undone.`}
            />
        </div>
    );
};

export default Productions;
