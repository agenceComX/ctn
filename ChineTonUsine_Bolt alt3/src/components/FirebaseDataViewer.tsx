import React, { useState, useEffect } from 'react';
import { SupplierMessageServiceWithFallback } from '../services/supplierMessageServiceWithFallback';
import { SupplierMessage } from '../types/message';

const FirebaseDataViewer: React.FC = () => {
    const [messages, setMessages] = useState<SupplierMessage[]>([]);
    const [suppliers, setSuppliers] = useState<{ [key: string]: any }>({});
    const [loading, setLoading] = useState(false);

    const loadData = async () => {
        setLoading(true);
        try {
            const allMessages = await SupplierMessageServiceWithFallback.getAllMessages();
            setMessages(allMessages);

            // Extraire les fournisseurs uniques des messages
            const uniqueSuppliers: { [key: string]: any } = {};
            allMessages.forEach(msg => {
                if (!uniqueSuppliers[msg.supplierId]) {
                    uniqueSuppliers[msg.supplierId] = {
                        id: msg.supplierId,
                        name: msg.supplierName,
                        email: msg.supplierEmail,
                        messageCount: 0,
                        products: new Set()
                    };
                }
                uniqueSuppliers[msg.supplierId].messageCount++;
                uniqueSuppliers[msg.supplierId].products.add(msg.productName);
            });

            // Convertir Set en Array pour l'affichage
            Object.values(uniqueSuppliers).forEach((supplier: any) => {
                supplier.products = Array.from(supplier.products);
            });

            setSuppliers(uniqueSuppliers);
        } catch (error) {
            console.error('Erreur chargement Firebase:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const clearLocalStorage = () => {
        SupplierMessageServiceWithFallback.clearLocalStorage();
        alert('Cache local supprimé');
        loadData();
    };

    return (
        <div className="fixed bottom-4 left-4 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-lg p-4 max-w-md max-h-96 overflow-y-auto z-50">
            <div className="flex justify-between items-center mb-3">
                <h3 className="font-bold text-gray-900 dark:text-white">
                    Données Firebase/Local
                </h3>
                <div className="flex gap-2">
                    <button
                        onClick={loadData}
                        className="text-xs bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
                    >
                        ↻ Actualiser
                    </button>
                    <button
                        onClick={clearLocalStorage}
                        className="text-xs bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                    >
                        🗑 Clear Local
                    </button>
                </div>
            </div>

            {loading ? (
                <p className="text-gray-500">Chargement...</p>
            ) : (
                <div className="space-y-4">
                    {/* Messages */}
                    <div>
                        <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">
                            Messages ({messages.length})
                        </h4>
                        {messages.length === 0 ? (
                            <p className="text-sm text-gray-500">Aucun message trouvé</p>
                        ) : (
                            <div className="space-y-2 max-h-32 overflow-y-auto">
                                {messages.slice(-3).map((msg, index) => (
                                    <div key={msg.id || index} className="text-xs bg-gray-50 dark:bg-gray-700 p-2 rounded">
                                        <div className="font-medium">{msg.subject}</div>
                                        <div className="text-gray-600 dark:text-gray-400">
                                            {msg.customerName} → {msg.supplierName}
                                        </div>
                                        <div className="text-gray-500">
                                            {msg.createdAt.toLocaleDateString()}
                                        </div>
                                    </div>
                                ))}
                                {messages.length > 3 && (
                                    <div className="text-xs text-gray-500 text-center">
                                        ... et {messages.length - 3} autres
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Fournisseurs */}
                    <div>
                        <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">
                            Fournisseurs ({Object.keys(suppliers).length})
                        </h4>
                        {Object.keys(suppliers).length === 0 ? (
                            <p className="text-sm text-gray-500">Aucun fournisseur trouvé</p>
                        ) : (
                            <div className="space-y-2 max-h-32 overflow-y-auto">
                                {Object.values(suppliers).map((supplier: any) => (
                                    <div key={supplier.id} className="text-xs bg-blue-50 dark:bg-blue-900/20 p-2 rounded">
                                        <div className="font-medium">{supplier.name}</div>
                                        <div className="text-gray-600 dark:text-gray-400">
                                            {supplier.email}
                                        </div>
                                        <div className="text-gray-500">
                                            {supplier.messageCount} messages • {supplier.products.length} produits
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default FirebaseDataViewer;
