import { Notification } from "@/models/notification"
import { useMemo, useState, useEffect } from "react";
import { DateTime } from 'luxon'
type UseNotificationsProps = {
    notifications: Notification[];
}

export function useNotifications({ notifications: initial }: UseNotificationsProps) {
    const [notifications, setNotifications] = useState(initial);

    useEffect(() => {
        console.log(notifications)
    }, [notifications])
    const unread = useMemo(() => notifications.filter(n => n.readAt == undefined), [notifications])
    const unreadCount = useMemo(() => unread.length, [unread])
    const archived = useMemo(() => notifications.filter(n => n.archived == true), [notifications])
    const archivedCount = useMemo(() => archived.length, [archived])
    const addNotification = (notification: Notification) => setNotifications(prev => [...prev, notification])

    const _update = (notificationId: string, updates: Partial<Notification>) => {
        setNotifications(prev =>
            prev.map(notification =>
                notification.id === notificationId
                    ? { ...notification, ...updates }
                    : notification
            )
        );
    }

    const read = (notificationId: string) => _update(notificationId, { readAt: DateTime.now().toISO() });
    const markAsUnread = (notificationId: string) => _update(notificationId, { readAt: undefined });
    const archive = (notificationId: string) => _update(notificationId, { archived: true });
    const restore = (notificationId: string) => _update(notificationId, { archived: false });
    return {
        unreadCount,
        unread,
        notifications,
        archivedCount,
        archived,
        addNotification,
        archive,
        read,
        markAsUnread,
        restore
    }
}