export interface SupplierMessage {
    id?: string;
    productId: string;
    productName: string;
    supplierId: string;
    supplierName: string;
    supplierEmail: string;
    customerName: string;
    customerEmail: string;
    customerPhone?: string;
    subject: string;
    message: string;
    quantity?: number;
    createdAt: Date;
    status: 'pending' | 'read' | 'replied' | 'archived';
    adminNotes?: string;
}

export interface MessageFormData {
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    subject: string;
    message: string;
    quantity: number;
}
