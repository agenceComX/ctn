/**
 * Gestionnaire d'erreurs centralisé pour l'application
 */

export enum ErrorType {
    FIREBASE_ERROR = 'FIREBASE_ERROR',
    NETWORK_ERROR = 'NETWORK_ERROR',
    VALIDATION_ERROR = 'VALIDATION_ERROR',
    UNKNOWN_ERROR = 'UNKNOWN_ERROR'
}

export interface AppError {
    type: ErrorType;
    message: string;
    originalError?: unknown;
    timestamp: Date;
}

/**
 * Classe pour gérer les erreurs de l'application
 */
export class ErrorHandler {
    /**
     * Traite une erreur Firebase et retourne un message utilisateur approprié
     */
    static handleFirebaseError(error: any): AppError {
        let message = 'Une erreur est survenue';

        if (error?.code) {
            switch (error.code) {
                case 'permission-denied':
                    message = 'Accès refusé. Vérifiez vos permissions.';
                    break;
                case 'unavailable':
                    message = 'Service temporairement indisponible. Veuillez réessayer.';
                    break;
                case 'failed-precondition':
                    message = 'Opération impossible. Vérifiez les conditions requises.';
                    break;
                case 'not-found':
                    message = 'Ressource non trouvée.';
                    break;
                case 'already-exists':
                    message = 'Cette ressource existe déjà.';
                    break;
                case 'resource-exhausted':
                    message = 'Quota dépassé. Veuillez réessayer plus tard.';
                    break;
                case 'unauthenticated':
                    message = 'Authentification requise.';
                    break;
                default:
                    message = `Erreur Firebase: ${error.message || 'Erreur inconnue'}`;
            }
        } else if (error?.message?.includes('index')) {
            message = 'Index de base de données requis. Contactez l\'administrateur.';
        }

        return {
            type: ErrorType.FIREBASE_ERROR,
            message,
            originalError: error,
            timestamp: new Date()
        };
    }

    /**
     * Traite les erreurs réseau
     */
    static handleNetworkError(error: any): AppError {
        let message = 'Erreur de connexion réseau';

        if (error?.code === 'ERR_CONNECTION_CLOSED') {
            message = 'Connexion interrompue. Vérifiez votre connexion internet.';
        } else if (error?.code === 'ERR_NETWORK') {
            message = 'Impossible de se connecter au serveur.';
        }

        return {
            type: ErrorType.NETWORK_ERROR,
            message,
            originalError: error,
            timestamp: new Date()
        };
    }

    /**
     * Traite une erreur générique et détermine son type
     */
    static handleError(error: any): AppError {
        // Erreurs Firebase
        if (error?.code && (error.code.includes('firestore') || error.code.includes('auth'))) {
            return this.handleFirebaseError(error);
        }

        // Erreurs réseau
        if (error?.code && error.code.includes('ERR_')) {
            return this.handleNetworkError(error);
        }

        // Erreur générique
        return {
            type: ErrorType.UNKNOWN_ERROR,
            message: error?.message || 'Une erreur inattendue est survenue',
            originalError: error,
            timestamp: new Date()
        };
    }

    /**
     * Log une erreur de manière structurée
     */
    static logError(error: AppError): void {
        const logData = {
            type: error.type,
            message: error.message,
            timestamp: error.timestamp.toISOString(),
            originalError: error.originalError
        };

        if (process.env.NODE_ENV === 'development') {
            console.group('🚨 Erreur capturée');
            console.error('Type:', error.type);
            console.error('Message:', error.message);
            console.error('Timestamp:', error.timestamp);
            if (error.originalError) {
                console.error('Erreur originale:', error.originalError);
            }
            console.groupEnd();
        } else {
            // En production, envoyer à un service de logging
            console.error('App Error:', logData);
        }
    }

    /**
     * Traite et log une erreur en une seule opération
     */
    static processError(error: any): AppError {
        const appError = this.handleError(error);
        this.logError(appError);
        return appError;
    }
}

export default ErrorHandler;
