import React, { useState, useEffect, useCallback } from 'react';
import { MessageSquare, Search, Plus, Send, Paperclip, MoreVertical, User, Clock, Star } from 'lucide-react';
import Button from '../../components/Button';
import BackButton from '../../components/BackButton';
import SupplierLayout from '../../layouts/SupplierLayout';
import { useLanguage } from '../../context/LanguageContext';
import { SupplierMessageServiceWithFallback } from '../../services/supplierMessageServiceWithFallback';
import { SupplierMessage } from '../../types/message';

const MessagesPage: React.FC = () => {
    const { t } = useLanguage();
    const [supplierMessages, setSupplierMessages] = useState<SupplierMessage[]>([]);
    const [selectedMessage, setSelectedMessage] = useState<SupplierMessage | null>(null);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'read' | 'replied'>('all');

    // Charger les messages du fournisseur
    const loadMessages = useCallback(async () => {
        setLoading(true);
        try {
            const messages = await SupplierMessageServiceWithFallback.getAllMessages();
            setSupplierMessages(messages);
        } catch (error) {
            console.error('Erreur lors du chargement des messages:', error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadMessages();
    }, [loadMessages]);

    // Marquer comme lu
    const markAsRead = async (messageId: string) => {
        try {
            await SupplierMessageServiceWithFallback.markAsRead(messageId);
            await loadMessages(); // Recharger les messages
        } catch (error) {
            console.error('Erreur lors du marquage comme lu:', error);
        }
    };

    // Archiver un message
    const archiveMessage = async (messageId: string) => {
        try {
            await SupplierMessageServiceWithFallback.archiveMessage(messageId);
            await loadMessages(); // Recharger les messages
            setSelectedMessage(null); // Fermer le message sélectionné
        } catch (error) {
            console.error('Erreur lors de l\'archivage:', error);
        }
    };

    // Filtrer les messages
    const filteredMessages = supplierMessages.filter(message => {
        const matchesSearch = message.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
            message.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            message.message.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesFilter = filterStatus === 'all' || message.status === filterStatus;

        return matchesSearch && matchesFilter;
    });

    // Formater la date
    const formatDate = (date: Date) => {
        const now = new Date();
        const diffTime = Math.abs(now.getTime() - date.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 1) {
            return "Aujourd'hui";
        } else if (diffDays === 2) {
            return "Hier";
        } else if (diffDays <= 7) {
            return `Il y a ${diffDays - 1} jours`;
        } else {
            return date.toLocaleDateString('fr-FR');
        }
    };

    // Obtenir la couleur du statut
    const getStatusColor = (status: string) => {
        switch (status) {
            case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'read': return 'bg-blue-100 text-blue-800 border-blue-200';
            case 'replied': return 'bg-green-100 text-green-800 border-green-200';
            case 'archived': return 'bg-gray-100 text-gray-800 border-gray-200';
            default: return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    return (
        <SupplierLayout>
            <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
                {/* Sidebar - Liste des messages */}
                <div className="w-1/3 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col">
                    {/* Header */}
                    <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between mb-4">
                            <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                                Messages clients
                            </h1>
                            <BackButton />
                        </div>

                        {/* Barre de recherche */}
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="Rechercher un message..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                            />
                        </div>

                        {/* Filtres */}
                        <div className="mt-3 flex gap-2">
                            {['all', 'pending', 'read', 'replied'].map((status) => (
                                <button
                                    key={status}
                                    onClick={() => setFilterStatus(status as any)}
                                    className={`px-3 py-1 rounded-full text-xs font-medium border ${filterStatus === status
                                            ? 'bg-blue-100 text-blue-800 border-blue-200'
                                            : 'bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200'
                                        }`}
                                >
                                    {status === 'all' ? 'Tous' :
                                        status === 'pending' ? 'En attente' :
                                            status === 'read' ? 'Lus' : 'Répondus'}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Liste des messages */}
                    <div className="flex-1 overflow-y-auto">
                        {loading ? (
                            <div className="p-4 text-center text-gray-500">Chargement...</div>
                        ) : filteredMessages.length === 0 ? (
                            <div className="p-4 text-center text-gray-500">
                                {searchTerm ? 'Aucun message trouvé' : 'Aucun message'}
                            </div>
                        ) : (
                            filteredMessages.map((message) => (
                                <div
                                    key={message.id}
                                    onClick={() => {
                                        setSelectedMessage(message);
                                        if (message.status === 'pending') {
                                            markAsRead(message.id!);
                                        }
                                    }}
                                    className={`p-4 border-b border-gray-100 dark:border-gray-700 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 ${selectedMessage?.id === message.id ? 'bg-blue-50 dark:bg-blue-900/20' : ''
                                        }`}
                                >
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-1">
                                                <h3 className="font-semibold text-gray-900 dark:text-white truncate">
                                                    {message.customerName}
                                                </h3>
                                                <span className={`px-2 py-1 rounded-full text-xs border ${getStatusColor(message.status)}`}>
                                                    {message.status === 'pending' ? 'Nouveau' :
                                                        message.status === 'read' ? 'Lu' :
                                                            message.status === 'replied' ? 'Répondu' : 'Archivé'}
                                                </span>
                                            </div>
                                            <p className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate mb-1">
                                                {message.subject}
                                            </p>
                                            <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
                                                {message.message}
                                            </p>
                                            <div className="flex items-center justify-between mt-2">
                                                <span className="text-xs text-gray-400">
                                                    {message.productName}
                                                </span>
                                                <span className="text-xs text-gray-400">
                                                    {formatDate(message.createdAt)}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Zone principale - Contenu du message */}
                <div className="flex-1 flex flex-col">
                    {selectedMessage ? (
                        <>
                            {/* Header du message */}
                            <div className="p-6 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
                                <div className="flex items-start justify-between">
                                    <div>
                                        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                                            {selectedMessage.subject}
                                        </h2>
                                        <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                                            <span>
                                                <User className="w-4 h-4 inline mr-1" />
                                                {selectedMessage.customerName}
                                            </span>
                                            <span>
                                                <Clock className="w-4 h-4 inline mr-1" />
                                                {formatDate(selectedMessage.createdAt)}
                                            </span>
                                            <span className={`px-2 py-1 rounded-full text-xs border ${getStatusColor(selectedMessage.status)}`}>
                                                {selectedMessage.status === 'pending' ? 'Nouveau' :
                                                    selectedMessage.status === 'read' ? 'Lu' :
                                                        selectedMessage.status === 'replied' ? 'Répondu' : 'Archivé'}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex gap-2">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => archiveMessage(selectedMessage.id!)}
                                        >
                                            Archiver
                                        </Button>
                                    </div>
                                </div>
                            </div>

                            {/* Contenu du message */}
                            <div className="flex-1 p-6 overflow-y-auto">
                                <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                                    {/* Informations produit */}
                                    <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                                        <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                                            Produit concerné
                                        </h3>
                                        <p className="text-gray-700 dark:text-gray-300">
                                            {selectedMessage.productName}
                                        </p>
                                        {selectedMessage.quantity && (
                                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                                Quantité demandée : {selectedMessage.quantity} unités
                                            </p>
                                        )}
                                    </div>

                                    {/* Coordonnées client */}
                                    <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                                        <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                                            Coordonnées du client
                                        </h3>
                                        <div className="space-y-1">
                                            <p className="text-gray-700 dark:text-gray-300">
                                                <strong>Nom :</strong> {selectedMessage.customerName}
                                            </p>
                                            <p className="text-gray-700 dark:text-gray-300">
                                                <strong>Email :</strong> {selectedMessage.customerEmail}
                                            </p>
                                            {selectedMessage.customerPhone && (
                                                <p className="text-gray-700 dark:text-gray-300">
                                                    <strong>Téléphone :</strong> {selectedMessage.customerPhone}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Message */}
                                    <div>
                                        <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                                            Message
                                        </h3>
                                        <div className="prose prose-sm max-w-none">
                                            <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                                                {selectedMessage.message}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Zone de réponse */}
                                <div className="mt-6 bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                                    <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                                        Répondre au client
                                    </h3>
                                    <div className="space-y-4">
                                        <textarea
                                            rows={4}
                                            placeholder="Tapez votre réponse ici..."
                                            className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                                        />
                                        <div className="flex justify-between items-center">
                                            <div className="flex gap-2">
                                                <button className="p-2 text-gray-400 hover:text-gray-600">
                                                    <Paperclip className="w-5 h-5" />
                                                </button>
                                            </div>
                                            <Button>
                                                <Send className="w-4 h-4 mr-2" />
                                                Envoyer la réponse
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="flex-1 flex items-center justify-center bg-gray-50 dark:bg-gray-900">
                            <div className="text-center">
                                <MessageSquare className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                                    Sélectionnez un message
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400">
                                    Choisissez un message dans la liste pour le consulter
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </SupplierLayout>
    );
};

export default MessagesPage;
