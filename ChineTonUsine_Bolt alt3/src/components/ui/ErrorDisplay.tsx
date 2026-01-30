import React from 'react';
import { ErrorType, AppError } from '../../utils/errorHandler';

interface ErrorDisplayProps {
    error: string | AppError | null;
    onRetry?: () => void;
    className?: string;
}

export const ErrorDisplay: React.FC<ErrorDisplayProps> = ({
    error,
    onRetry,
    className = ''
}) => {
    if (!error) return null;

    const errorMessage = typeof error === 'string' ? error : error.message;
    const errorType = typeof error === 'string' ? ErrorType.UNKNOWN_ERROR : error.type;

    const getErrorIcon = () => {
        switch (errorType) {
            case ErrorType.NETWORK_ERROR:
                return '🌐';
            case ErrorType.FIREBASE_ERROR:
                return '🔥';
            case ErrorType.VALIDATION_ERROR:
                return '⚠️';
            default:
                return '❌';
        }
    };

    const getErrorColor = () => {
        switch (errorType) {
            case ErrorType.NETWORK_ERROR:
                return 'bg-blue-50 border-blue-200 text-blue-800';
            case ErrorType.FIREBASE_ERROR:
                return 'bg-orange-50 border-orange-200 text-orange-800';
            case ErrorType.VALIDATION_ERROR:
                return 'bg-yellow-50 border-yellow-200 text-yellow-800';
            default:
                return 'bg-red-50 border-red-200 text-red-800';
        }
    };

    return (
        <div className={`rounded-lg border p-4 ${getErrorColor()} ${className}`}>
            <div className="flex items-start">
                <div className="flex-shrink-0">
                    <span className="text-lg" role="img" aria-label="Error">
                        {getErrorIcon()}
                    </span>
                </div>
                <div className="ml-3 flex-1">
                    <h3 className="text-sm font-medium">
                        {errorType === ErrorType.NETWORK_ERROR && 'Problème de connexion'}
                        {errorType === ErrorType.FIREBASE_ERROR && 'Erreur de base de données'}
                        {errorType === ErrorType.VALIDATION_ERROR && 'Erreur de validation'}
                        {errorType === ErrorType.UNKNOWN_ERROR && 'Erreur inattendue'}
                    </h3>
                    <div className="mt-1 text-sm opacity-90">
                        <p>{errorMessage}</p>
                    </div>
                    {onRetry && (
                        <div className="mt-3">
                            <button
                                type="button"
                                onClick={onRetry}
                                className="inline-flex items-center rounded-md px-3 py-2 text-xs font-medium transition-colors hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-offset-2"
                            >
                                🔄 Réessayer
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

interface LoadingSpinnerProps {
    className?: string;
    size?: 'sm' | 'md' | 'lg';
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
    className = '',
    size = 'md'
}) => {
    const sizeClasses = {
        sm: 'h-4 w-4',
        md: 'h-8 w-8',
        lg: 'h-12 w-12'
    };

    return (
        <div className={`flex items-center justify-center ${className}`}>
            <div
                className={`animate-spin rounded-full border-2 border-gray-300 border-t-blue-600 ${sizeClasses[size]}`}
                role="status"
                aria-label="Chargement"
            >
                <span className="sr-only">Chargement...</span>
            </div>
        </div>
    );
};

interface EmptyStateProps {
    title: string;
    description?: string;
    action?: {
        label: string;
        onClick: () => void;
    };
    icon?: string;
    className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
    title,
    description,
    action,
    icon = '📦',
    className = ''
}) => {
    return (
        <div className={`flex flex-col items-center justify-center py-12 text-center ${className}`}>
            <span className="text-4xl mb-4" role="img" aria-label="Empty">
                {icon}
            </span>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
                {title}
            </h3>
            {description && (
                <p className="text-gray-500 mb-6 max-w-md">
                    {description}
                </p>
            )}
            {action && (
                <button
                    type="button"
                    onClick={action.onClick}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                    {action.label}
                </button>
            )}
        </div>
    );
};

export default ErrorDisplay;
