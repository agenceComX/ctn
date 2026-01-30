import React, { useState, useEffect } from 'react';
import { SupplierMessageServiceWithFallback } from '../services/supplierMessageServiceWithFallback';
import { SupplierMessage } from '../types/message';

const TestMessages: React.FC = () => {
    const [messages, setMessages] = useState<SupplierMessage[]>([]);
    const [loading, setLoading] = useState(false);
    const [sending, setSending] = useState(false);

    const loadMessages = async () => {
        setLoading(true);
        try {
            const data = await SupplierMessageServiceWithFallback.getAllMessages();
            setMessages(data);
        } catch (error) {
            console.error('Erreur chargement:', error);
        } finally {
            setLoading(false);
        }
    };

    const sendTestMessage = async () => {
        setSending(true);
        try {
            const testProduct = {
                id: 'test-1',
                name: 'Smartphone Test',
                moq: 50,
                supplier: {
                    id: 'supplier-1',
                    name: 'Test Supplier',
                    email: 'supplier@test.com'
                }
            };

            const testFormData = {
                customerName: 'Client Test',
                customerEmail: 'client@test.com',
                customerPhone: '+33123456789',
                subject: 'Message de test Firebase',
                message: 'Ceci est un message de test pour vérifier que Firebase fonctionne correctement.',
                quantity: 100
            };

            await SupplierMessageServiceWithFallback.sendMessage(testProduct, testFormData);
            await loadMessages(); // Recharger les messages
            alert('Message de test envoyé avec succès !');
        } catch (error) {
            console.error('Erreur envoi test:', error);
            alert('Erreur lors de l\'envoi du message de test');
        } finally {
            setSending(false);
        }
    };

    useEffect(() => {
        loadMessages();
    }, []);

    return (
        <div className="fixed bottom-4 right-4 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 max-w-sm border">
            <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                Messages Firebase ({messages.length})
            </h3>
            <div className="space-y-2 mb-2">
                <button
                    onClick={loadMessages}
                    disabled={loading}
                    className="w-full px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-blue-400 text-sm"
                >
                    {loading ? 'Chargement...' : 'Actualiser'}
                </button>
                <button
                    onClick={sendTestMessage}
                    disabled={sending}
                    className="w-full px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-green-400 text-sm"
                >
                    {sending ? 'Envoi...' : 'Test envoi'}
                </button>
            </div>
            <div className="max-h-40 overflow-y-auto">
                {messages.length === 0 ? (
                    <div className="text-xs text-gray-500 text-center py-4">
                        Aucun message
                    </div>
                ) : (
                    messages.map((msg, index) => (
                        <div key={msg.id || index} className="text-xs text-gray-600 dark:text-gray-400 py-1 border-b border-gray-200 dark:border-gray-700">
                            <div className="font-semibold">{msg.customerName}</div>
                            <div className="truncate">{msg.productName}</div>
                            <div className="text-green-600">{msg.status}</div>
                            <div className="text-gray-400">{msg.createdAt.toLocaleString()}</div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default TestMessages;
