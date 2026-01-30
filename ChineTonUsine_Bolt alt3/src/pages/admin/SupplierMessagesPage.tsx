import React, { useState, useEffect } from 'react';
import {
    MessageSquare,
    Eye,
    Archive,
    Clock,
    CheckCircle,
    Mail,
    User,
    Package,
    Calendar,
    Phone,
    Filter
} from 'lucide-react';
import { SupplierMessageServiceWithFallback } from '../../services/supplierMessageServiceWithFallback';
import { SupplierMessage } from '../../types/message';
import { useLanguage } from '../../context/LanguageContext';

const SupplierMessagesPage: React.FC = () => {
    const { t } = useLanguage();
    const [messages, setMessages] = useState<SupplierMessage[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [filterStatus, setFilterStatus] = useState<string>('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedMessage, setSelectedMessage] = useState<SupplierMessage | null>(null);
    const [showDetails, setShowDetails] = useState(false);

    useEffect(() => {
        loadMessages();
    }, []);

    const loadMessages = async () => {
        try {
            setLoading(true);
            const data = await SupplierMessageServiceWithFallback.getAllMessages();
            setMessages(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors du chargement');
        } finally {
            setLoading(false);
        }
    };

    const handleMarkAsRead = async (messageId: string) => {
        try {
            await SupplierMessageServiceWithFallback.markAsRead(messageId);
            setMessages(prev =>
                prev.map(msg =>
                    msg.id === messageId
                        ? { ...msg, status: 'read' as const }
                        : msg
                )
            );
        } catch (err) {
            console.error('Erreur lors du marquage:', err);
        }
    };

    const handleArchive = async (messageId: string) => {
        try {
            await SupplierMessageServiceWithFallback.archiveMessage(messageId);
            setMessages(prev =>
                prev.map(msg =>
                    msg.id === messageId
                        ? { ...msg, status: 'archived' as const }
                        : msg
                )
            );
        } catch (err) {
            console.error('Erreur lors de l\'archivage:', err);
        }
    };

    const filteredMessages = messages.filter(message => {
        const matchesSearch =
            message.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            message.supplierName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            message.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            message.subject.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStatus = filterStatus === 'all' || message.status === filterStatus;

        return matchesSearch && matchesStatus;
    });

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'pending':
                return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
            case 'read':
                return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
            case 'replied':
                return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
            case 'archived':
                return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
            default:
                return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'pending':
                return <Clock size={14} />;
            case 'read':
                return <Eye size={14} />;
            case 'replied':
                return <CheckCircle size={14} />;
            case 'archived':
                return <Archive size={14} />;
            default:
                return <Clock size={14} />;
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                        Messages des Fournisseurs
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        Gérez les demandes de contact des clients
                    </p>
                </div>

                {/* Statistiques */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                    {[
                        { label: 'Total', value: messages.length, color: 'bg-blue-500', icon: MessageSquare },
                        { label: 'En attente', value: messages.filter(m => m.status === 'pending').length, color: 'bg-yellow-500', icon: Clock },
                        { label: 'Traités', value: messages.filter(m => m.status === 'replied').length, color: 'bg-green-500', icon: CheckCircle },
                        { label: 'Archivés', value: messages.filter(m => m.status === 'archived').length, color: 'bg-gray-500', icon: Archive }
                    ].map((stat, index) => (
                        <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                                        {stat.label}
                                    </p>
                                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                        {stat.value}
                                    </p>
                                </div>
                                <div className={`p-3 rounded-lg ${stat.color}`}>
                                    <stat.icon className="w-6 h-6 text-white" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Filtres */}
                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 mb-6 shadow-sm">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1">
                            <input
                                type="text"
                                placeholder="Rechercher par client, fournisseur, produit ou sujet..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                            />
                        </div>
                        <div className="flex items-center gap-2">
                            <Filter size={20} className="text-gray-400" />
                            <select
                                value={filterStatus}
                                onChange={(e) => setFilterStatus(e.target.value)}
                                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                            >
                                <option value="all">Tous les statuts</option>
                                <option value="pending">En attente</option>
                                <option value="read">Lus</option>
                                <option value="replied">Traités</option>
                                <option value="archived">Archivés</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Messages */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden">
                    {error && (
                        <div className="p-4 bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500">
                            <p className="text-red-700 dark:text-red-400">{error}</p>
                        </div>
                    )}

                    {filteredMessages.length === 0 ? (
                        <div className="text-center py-12">
                            <MessageSquare size={48} className="mx-auto text-gray-400 mb-4" />
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                Aucun message trouvé
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400">
                                {messages.length === 0
                                    ? "Aucun message de fournisseur pour le moment"
                                    : "Aucun message ne correspond à vos critères de recherche"
                                }
                            </p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50 dark:bg-gray-700">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                            Client
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                            Fournisseur
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                            Produit
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                            Sujet
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                            Date
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                            Statut
                                        </th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                                    {filteredMessages.map((message) => (
                                        <tr key={message.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center">
                                                    <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                                                        <User size={16} className="text-blue-600 dark:text-blue-400" />
                                                    </div>
                                                    <div className="ml-3">
                                                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                                                            {message.customerName}
                                                        </div>
                                                        <div className="text-sm text-gray-500 dark:text-gray-400">
                                                            {message.customerEmail}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm text-gray-900 dark:text-white">
                                                    {message.supplierName}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm text-gray-900 dark:text-white">
                                                    {message.productName}
                                                </div>
                                                {message.quantity && (
                                                    <div className="text-xs text-gray-500 dark:text-gray-400">
                                                        Qté: {message.quantity}
                                                    </div>
                                                )}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="text-sm text-gray-900 dark:text-white max-w-xs truncate">
                                                    {message.subject}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                                                <div className="flex items-center">
                                                    <Calendar size={14} className="mr-1" />
                                                    {message.createdAt.toLocaleDateString('fr-FR')}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(message.status)}`}>
                                                    {getStatusIcon(message.status)}
                                                    <span className="ml-1 capitalize">{message.status}</span>
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                <div className="flex items-center justify-end gap-2">
                                                    <button
                                                        onClick={() => {
                                                            setSelectedMessage(message);
                                                            setShowDetails(true);
                                                        }}
                                                        className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                                                    >
                                                        <Eye size={16} />
                                                    </button>
                                                    {message.status === 'pending' && (
                                                        <button
                                                            onClick={() => handleMarkAsRead(message.id!)}
                                                            className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300"
                                                        >
                                                            <CheckCircle size={16} />
                                                        </button>
                                                    )}
                                                    {message.status !== 'archived' && (
                                                        <button
                                                            onClick={() => handleArchive(message.id!)}
                                                            className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-300"
                                                        >
                                                            <Archive size={16} />
                                                        </button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                {/* Modal de détails */}
                {showDetails && selectedMessage && (
                    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                        <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                            <div className="p-6">
                                <div className="flex items-center justify-between mb-6">
                                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                                        Détails du Message
                                    </h2>
                                    <button
                                        onClick={() => setShowDetails(false)}
                                        className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                                    >
                                        ✕
                                    </button>
                                </div>

                                <div className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                                Client
                                            </label>
                                            <p className="text-gray-900 dark:text-white">{selectedMessage.customerName}</p>
                                            <p className="text-sm text-gray-500 dark:text-gray-400">{selectedMessage.customerEmail}</p>
                                            {selectedMessage.customerPhone && (
                                                <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center">
                                                    <Phone size={12} className="mr-1" />
                                                    {selectedMessage.customerPhone}
                                                </p>
                                            )}
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                                Fournisseur
                                            </label>
                                            <p className="text-gray-900 dark:text-white">{selectedMessage.supplierName}</p>
                                            <p className="text-sm text-gray-500 dark:text-gray-400">{selectedMessage.supplierEmail}</p>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                            Produit concerné
                                        </label>
                                        <div className="flex items-center gap-2">
                                            <Package size={16} className="text-gray-400" />
                                            <span className="text-gray-900 dark:text-white">{selectedMessage.productName}</span>
                                            {selectedMessage.quantity && (
                                                <span className="text-sm text-gray-500 dark:text-gray-400">
                                                    (Qté: {selectedMessage.quantity})
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                            Sujet
                                        </label>
                                        <p className="text-gray-900 dark:text-white">{selectedMessage.subject}</p>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                            Message
                                        </label>
                                        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                                            <p className="text-gray-900 dark:text-white whitespace-pre-wrap">
                                                {selectedMessage.message}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                                        <div className="flex items-center gap-2">
                                            <Calendar size={16} className="text-gray-400" />
                                            <span className="text-sm text-gray-500 dark:text-gray-400">
                                                {selectedMessage.createdAt.toLocaleString('fr-FR')}
                                            </span>
                                        </div>
                                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedMessage.status)}`}>
                                            {getStatusIcon(selectedMessage.status)}
                                            <span className="ml-1 capitalize">{selectedMessage.status}</span>
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SupplierMessagesPage;
