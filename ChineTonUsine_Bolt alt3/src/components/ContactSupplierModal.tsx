import React, { useState, useEffect } from 'react';
import { X, Send, User, Mail, Phone, MessageSquare, Package } from 'lucide-react';
import { SupplierMessageServiceWithFallback } from '../services/supplierMessageServiceWithFallback';
import { MessageFormData } from '../types/message';

interface ProductListItem {
    id?: string;
    name: string;
    moq: number;
    supplier: {
        id: string;
        name: string;
        email: string;
        location?: string;
    };
}

interface ContactSupplierModalProps {
    isOpen: boolean;
    onClose: () => void;
    product: ProductListItem | null;
    quantity?: number;
}

const ContactSupplierModal: React.FC<ContactSupplierModalProps> = ({
    isOpen,
    onClose,
    product,
    quantity = 0
}) => {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [formData, setFormData] = useState<MessageFormData>({
        customerName: '',
        customerEmail: '',
        customerPhone: '',
        subject: '',
        message: '',
        quantity: 1
    });

    // Initialiser le formulaire quand le produit change
    useEffect(() => {
        if (product) {
            setFormData({
                customerName: '',
                customerEmail: '',
                customerPhone: '',
                subject: `Demande d'information - ${product.name}`,
                message: `Bonjour,\n\nJe suis intéressé(e) par votre produit "${product.name}".\n\nPouvez-vous me fournir plus d'informations concernant :\n- Les délais de livraison\n- Les conditions de paiement\n- La possibilité d'échantillons\n\nCordialement,`,
                quantity: Math.max(quantity, product.moq)
            });
        }
        setSuccess(false);
        setError(null);
    }, [product, quantity]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'quantity' ? parseInt(value) || 0 : value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            // Validation des champs requis
            if (!formData.customerName.trim() || !formData.customerEmail.trim() || !formData.message.trim()) {
                throw new Error('Veuillez remplir tous les champs obligatoires.');
            }

            // Validation de l'email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(formData.customerEmail)) {
                throw new Error('Veuillez saisir une adresse email valide.');
            }

            // Validation de la quantité
            if (product && formData.quantity < product.moq) {
                throw new Error(`La quantité minimum est de ${product.moq} unités.`);
            }

            if (!product) {
                throw new Error('Informations produit manquantes.');
            }

            await SupplierMessageServiceWithFallback.sendMessage(product, formData);

            setSuccess(true);
            setTimeout(() => {
                onClose();
                setSuccess(false);
                // Reset form
                setFormData({
                    customerName: '',
                    customerEmail: '',
                    customerPhone: '',
                    subject: `Demande d'information - ${product?.name || 'Produit'}`,
                    message: `Bonjour,\n\nJe suis intéressé(e) par votre produit "${product?.name || 'Produit'}".\n\nPouvez-vous me fournir plus d'informations concernant :\n- Les délais de livraison\n- Les conditions de paiement\n- La possibilité d'échantillons\n\nCordialement,`,
                    quantity: Math.max(quantity, product?.moq || 1)
                });
            }, 2000);

        } catch (err) {
            setError(err instanceof Error ? err.message : 'Une erreur est survenue');
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen || !product) return null;

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                {success ? (
                    // Message de succès
                    <div className="p-8 text-center">
                        <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Send className="w-8 h-8 text-green-600 dark:text-green-400" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                            Message envoyé !
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400">
                            Votre message a été transmis au fournisseur <strong>{product.supplier.name}</strong>.
                            Vous recevrez une réponse sous 24-48h.
                        </p>
                    </div>
                ) : (
                    // Formulaire
                    <>
                        {/* Header */}
                        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
                            <div>
                                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                                    Contacter le fournisseur
                                </h2>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                    {product.supplier.name} • {product.supplier.location}
                                </p>
                            </div>
                            <button
                                onClick={onClose}
                                className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        {/* Informations produit */}
                        <div className="p-6 bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
                            <div className="flex items-center gap-3">
                                <Package className="w-5 h-5 text-blue-600" />
                                <div>
                                    <h3 className="font-semibold text-gray-900 dark:text-white">
                                        {product.name}
                                    </h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        MOQ : {product.moq} unités
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Formulaire */}
                        <form onSubmit={handleSubmit} className="p-6 space-y-6">
                            {error && (
                                <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                                    <p className="text-red-700 dark:text-red-400 text-sm">{error}</p>
                                </div>
                            )}

                            {/* Informations personnelles */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        <User className="inline w-4 h-4 mr-1" />
                                        Nom complet *
                                    </label>
                                    <input
                                        type="text"
                                        name="customerName"
                                        value={formData.customerName}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                        placeholder="Votre nom complet"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        <Mail className="inline w-4 h-4 mr-1" />
                                        Email *
                                    </label>
                                    <input
                                        type="email"
                                        name="customerEmail"
                                        value={formData.customerEmail}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                        placeholder="votre@email.com"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        <Phone className="inline w-4 h-4 mr-1" />
                                        Téléphone
                                    </label>
                                    <input
                                        type="tel"
                                        name="customerPhone"
                                        value={formData.customerPhone}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                        placeholder="+33 1 23 45 67 89"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Quantité souhaitée
                                    </label>
                                    <input
                                        type="number"
                                        name="quantity"
                                        value={formData.quantity}
                                        onChange={handleInputChange}
                                        min={product.moq}
                                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                    />
                                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                        Quantité minimum : {product.moq}
                                    </p>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Sujet *
                                </label>
                                <input
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    <MessageSquare className="inline w-4 h-4 mr-1" />
                                    Message *
                                </label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleInputChange}
                                    required
                                    rows={6}
                                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none"
                                    placeholder="Décrivez votre demande..."
                                />
                            </div>

                            {/* Boutons */}
                            <div className="flex gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                                >
                                    Annuler
                                </button>
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-blue-400 transition-colors flex items-center justify-center gap-2"
                                >
                                    {loading ? (
                                        <>
                                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                            Envoi...
                                        </>
                                    ) : (
                                        <>
                                            <Send size={16} />
                                            Envoyer le message
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
};

export default ContactSupplierModal;
