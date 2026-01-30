import {
    collection,
    addDoc,
    getDocs,
    doc,
    updateDoc,
    query,
    orderBy,
    where,
    serverTimestamp
} from 'firebase/firestore';
import { db } from '../lib/firebaseClient';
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

const MESSAGES_COLLECTION = 'supplier_messages';

export class SupplierMessageService {

    /**
     * Envoyer un message à un fournisseur
     */
    static async sendMessage(
        product: ProductListItem,
        formData: MessageFormData
    ): Promise<string> {
        try {
            const messageData: Omit<SupplierMessage, 'id'> = {
                productId: product.id!,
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

            const docRef = await addDoc(collection(db, MESSAGES_COLLECTION), {
                ...messageData,
                createdAt: serverTimestamp()
            });

            console.log('Message envoyé avec ID:', docRef.id);
            return docRef.id;
        } catch (error) {
            console.error('Erreur lors de l\'envoi du message:', error);
            throw new Error('Impossible d\'envoyer le message. Veuillez réessayer.');
        }
    }

    /**
     * Récupérer tous les messages (pour l'admin)
     */
    static async getAllMessages(): Promise<SupplierMessage[]> {
        try {
            const q = query(
                collection(db, MESSAGES_COLLECTION),
                orderBy('createdAt', 'desc')
            );

            const querySnapshot = await getDocs(q);
            return querySnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data(),
                createdAt: doc.data().createdAt?.toDate() || new Date()
            })) as SupplierMessage[];
        } catch (error) {
            console.error('Erreur lors de la récupération des messages:', error);
            throw new Error('Impossible de charger les messages.');
        }
    }

    /**
     * Récupérer les messages d'un fournisseur spécifique
     */
    static async getMessagesBySupplier(supplierId: string): Promise<SupplierMessage[]> {
        try {
            const q = query(
                collection(db, MESSAGES_COLLECTION),
                where('supplierId', '==', supplierId),
                orderBy('createdAt', 'desc')
            );

            const querySnapshot = await getDocs(q);
            return querySnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data(),
                createdAt: doc.data().createdAt?.toDate() || new Date()
            })) as SupplierMessage[];
        } catch (error) {
            console.error('Erreur lors de la récupération des messages du fournisseur:', error);
            throw new Error('Impossible de charger les messages du fournisseur.');
        }
    }

    /**
     * Marquer un message comme lu
     */
    static async markAsRead(messageId: string): Promise<void> {
        try {
            const messageRef = doc(db, MESSAGES_COLLECTION, messageId);
            await updateDoc(messageRef, {
                status: 'read'
            });
        } catch (error) {
            console.error('Erreur lors du marquage du message comme lu:', error);
            throw new Error('Impossible de marquer le message comme lu.');
        }
    }

    /**
     * Archiver un message
     */
    static async archiveMessage(messageId: string): Promise<void> {
        try {
            const messageRef = doc(db, MESSAGES_COLLECTION, messageId);
            await updateDoc(messageRef, {
                status: 'archived'
            });
        } catch (error) {
            console.error('Erreur lors de l\'archivage du message:', error);
            throw new Error('Impossible d\'archiver le message.');
        }
    }

    /**
     * Ajouter des notes admin à un message
     */
    static async addAdminNotes(messageId: string, notes: string): Promise<void> {
        try {
            const messageRef = doc(db, MESSAGES_COLLECTION, messageId);
            await updateDoc(messageRef, {
                adminNotes: notes,
                status: 'replied'
            });
        } catch (error) {
            console.error('Erreur lors de l\'ajout des notes admin:', error);
            throw new Error('Impossible d\'ajouter les notes admin.');
        }
    }

    /**
     * Récupérer les statistiques des messages
     */
    static async getMessageStats() {
        try {
            const allMessages = await this.getAllMessages();

            return {
                total: allMessages.length,
                pending: allMessages.filter(m => m.status === 'pending').length,
                read: allMessages.filter(m => m.status === 'read').length,
                replied: allMessages.filter(m => m.status === 'replied').length,
                archived: allMessages.filter(m => m.status === 'archived').length
            };
        } catch (error) {
            console.error('Erreur lors du calcul des statistiques:', error);
            return {
                total: 0,
                pending: 0,
                read: 0,
                replied: 0,
                archived: 0
            };
        }
    }
}
