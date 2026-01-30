import React, { useState, useEffect } from 'react';
import { AlertTriangle, X } from 'lucide-react';

interface FirebaseStatusNotificationProps {
    show: boolean;
    onClose: () => void;
}

const FirebaseStatusNotification: React.FC<FirebaseStatusNotificationProps> = ({ show, onClose }) => {
    const [isVisible, setIsVisible] = useState(show);

    useEffect(() => {
        setIsVisible(show);
    }, [show]);

    if (!isVisible) return null;

    return (
        <div className="fixed bottom-4 right-4 z-50 max-w-md">
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 shadow-lg">
                <div className="flex items-start">
                    <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5 mr-3 flex-shrink-0" />
                    <div className="flex-1">
                        <h3 className="text-sm font-medium text-yellow-800">
                            Mode hors ligne activé
                        </h3>
                        <p className="text-sm text-yellow-700 mt-1">
                            Firebase n'est pas disponible. Vos messages sont sauvegardés localement et seront synchronisés dès que la connexion sera rétablie.
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="ml-3 text-yellow-600 hover:text-yellow-800"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FirebaseStatusNotification;
