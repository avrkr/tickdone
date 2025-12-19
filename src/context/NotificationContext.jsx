import { createContext, useContext, useState, useEffect } from 'react';

const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
    const [permission, setPermission] = useState(Notification.permission);

    useEffect(() => {
        if ('Notification' in window) {
            setPermission(Notification.permission);
        }
    }, []);

    const requestPermission = async () => {
        if (!('Notification' in window)) return false;
        const result = await Notification.requestPermission();
        setPermission(result);
        return result === 'granted';
    };

    const sendNotification = (title, options) => {
        if (permission === 'granted') {
            new Notification(title, {
                icon: '/logo.svg',
                ...options
            });
        }
    };

    return (
        <NotificationContext.Provider value={{ permission, requestPermission, sendNotification }}>
            {children}
        </NotificationContext.Provider>
    );
};

export const useNotification = () => useContext(NotificationContext);
