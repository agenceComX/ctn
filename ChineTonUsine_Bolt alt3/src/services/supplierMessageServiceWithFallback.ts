import { SupplierMessage, MessageFormData } from '../types/message';

// Interface temporaire pour éviter l'erreur d'import
interface ProductListItem {
    id?: string;
    name: string;
    supplier: {
        id: string;
        name: string;
        email: string;
    };
}

const MESSAGES_STORAGE_KEY = 'supplier_messages_fallback';

export class SupplierMessageServiceWithFallback {

    /**
     * Envoyer un message à un fournisseur (fallback localStorage)
     */
    static async sendMessage(
        product: ProductListItem,
        formData: MessageFormData
    ): Promise<string> {
        try {
            // Essayer d'abord Firebase
            const { SupplierMessageService } = await import('./supplierMessageService');
            return await SupplierMessageService.sendMessage(product, formData);
        } catch (firebaseError) {
            console.warn('Firebase non disponible, utilisation du fallback localStorage:', firebaseError);

            // Fallback vers localStorage
            const messageData: SupplierMessage = {
                id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
                productId: product.id || 'unknown',
                productName: product.name,
                supplierId: product.supplier.id,
                supplierName: product.supplier.name,
                supplierEmail: product.supplier.email,
                customerName: formData.customerName,
                customerEmail: formData.customerEmail,
                customerPhone: formData.customerPhone,
                subject: formData.subject,
                message: formData.message,
                quantity: formData.quantity,
                createdAt: new Date(),
                status: 'pending'
            };

            // Sauvegarder dans localStorage
            const existingMessages = this.getLocalMessages();
            existingMessages.push(messageData);
            localStorage.setItem(MESSAGES_STORAGE_KEY, JSON.stringify(existingMessages));

            console.log('Message sauvegardé localement:', messageData);
            return messageData.id!;
        }
    }

    /**
     * Récupérer tous les messages
     */
    static async getAllMessages(): Promise<SupplierMessage[]> {
        try {
            // Essayer d'abord Firebase
            const { SupplierMessageService } = await import('./supplierMessageService');
            return await SupplierMessageService.getAllMessages();
        } catch (firebaseError) {
            console.warn('Firebase non disponible, récupération depuis localStorage:', firebaseError);
            return this.getLocalMessages();
        }
    }

    /**
     * Marquer un message comme lu
     */
    static async markAsRead(messageId: string): Promise<void> {
        try {
            // Essayer d'abord Firebase
            const { SupplierMessageService } = await import('./supplierMessageService');
            await SupplierMessageService.markAsRead(messageId);
        } catch (firebaseError) {
            console.warn('Firebase non disponible, mise à jour locale:', firebaseError);

            const messages = this.getLocalMessages();
            const messageIndex = messages.findIndex(msg => msg.id === messageId);
            if (messageIndex !== -1) {
                messages[messageIndex].status = 'read';
                localStorage.setItem(MESSAGES_STORAGE_KEY, JSON.stringify(messages));
            }
        }
    }

    /**
     * Archiver un message
     */
    static async archiveMessage(messageId: string): Promise<void> {
        try {
            // Essayer d'abord Firebase
            const { SupplierMessageService } = await import('./supplierMessageService');
            await SupplierMessageService.archiveMessage(messageId);
        } catch (firebaseError) {
            console.warn('Firebase non disponible, archivage local:', firebaseError);

            const messages = this.getLocalMessages();
            const messageIndex = messages.findIndex(msg => msg.id === messageId);
            if (messageIndex !== -1) {
                messages[messageIndex].status = 'archived';
                localStorage.setItem(MESSAGES_STORAGE_KEY, JSON.stringify(messages));
            }
        }
    }

    /**
     * Récupérer les messages depuis localStorage
     */
    private static getLocalMessages(): SupplierMessage[] {
        try {
            const stored = localStorage.getItem(MESSAGES_STORAGE_KEY);
            if (!stored) return [];

            const messages = JSON.parse(stored);
            // Convertir les dates string en objets Date
            return messages.map((msg: any) => ({
                ...msg,
                createdAt: new Date(msg.createdAt)
            }));
        } catch (error) {
            console.error('Erreur lors de la récupération des messages locaux:', error);
            return [];
        }
    }

    /**
     * Récupérer les messages non lus
     */
    static async getUnreadMessages(): Promise<SupplierMessage[]> {
        const allMessages = await this.getAllMessages();
        return allMessages.filter(msg => msg.status === 'pending');
    }

    /**
     * Compter les messages non lus
     */
    static async getUnreadCount(): Promise<number> {
        const unreadMessages = await this.getUnreadMessages();
        return unreadMessages.length;
    }

    /**
     * Nettoyer le cache local (pour les tests)
     */
    static clearLocalStorage(): void {
        localStorage.removeItem(MESSAGES_STORAGE_KEY);
        console.log('Cache local des messages supprimé');
    }
}

export default SupplierMessageServiceWithFallback;
