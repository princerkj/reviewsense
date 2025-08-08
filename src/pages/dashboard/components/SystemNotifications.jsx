import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SystemNotifications = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'success',
      title: 'Analysis Complete',
      message: 'Product Review Analysis #PR-2024-001 has been completed successfully.',
      timestamp: '2 minutes ago',
      isRead: false
    },
    {
      id: 2,
      type: 'warning',
      title: 'Processing Delayed',
      message: 'Large dataset processing is taking longer than expected. Estimated completion: 15 minutes.',
      timestamp: '5 minutes ago',
      isRead: false
    },
    {
      id: 3,
      type: 'info',
      title: 'System Update',
      message: 'New sentiment analysis model v2.1 is now available with improved accuracy.',
      timestamp: '1 hour ago',
      isRead: true
    },
    {
      id: 4,
      type: 'error',
      title: 'Upload Failed',
      message: 'File "reviews_batch_3.csv" failed to upload. Please check file format and try again.',
      timestamp: '2 hours ago',
      isRead: true
    }
  ]);

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'success':
        return 'CheckCircle';
      case 'warning':
        return 'AlertTriangle';
      case 'error':
        return 'XCircle';
      default:
        return 'Info';
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'success':
        return 'text-success';
      case 'warning':
        return 'text-warning';
      case 'error':
        return 'text-error';
      default:
        return 'text-primary';
    }
  };

  const markAsRead = (id) => {
    setNotifications(prev => 
      prev?.map(notif => 
        notif?.id === id ? { ...notif, isRead: true } : notif
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev?.map(notif => ({ ...notif, isRead: true }))
    );
  };

  const unreadCount = notifications?.filter(n => !n?.isRead)?.length;

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <h3 className="text-lg font-semibold text-text-primary">Notifications</h3>
          {unreadCount > 0 && (
            <span className="px-2 py-1 bg-primary text-primary-foreground text-xs rounded-full">
              {unreadCount}
            </span>
          )}
        </div>
        {unreadCount > 0 && (
          <Button variant="ghost" size="sm" onClick={markAllAsRead}>
            Mark all read
          </Button>
        )}
      </div>
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {notifications?.map((notification) => (
          <div
            key={notification?.id}
            className={`p-3 rounded-lg border transition-colors duration-200 cursor-pointer ${
              notification?.isRead 
                ? 'bg-muted/30 border-border' :'bg-card border-primary/20 hover:bg-primary/5'
            }`}
            onClick={() => markAsRead(notification?.id)}
          >
            <div className="flex items-start space-x-3">
              <Icon 
                name={getNotificationIcon(notification?.type)} 
                size={16} 
                className={`mt-0.5 ${getNotificationColor(notification?.type)}`}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className={`text-sm font-medium ${
                    notification?.isRead ? 'text-text-secondary' : 'text-text-primary'
                  }`}>
                    {notification?.title}
                  </h4>
                  {!notification?.isRead && (
                    <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></div>
                  )}
                </div>
                <p className={`text-sm ${
                  notification?.isRead ? 'text-text-secondary' : 'text-text-secondary'
                }`}>
                  {notification?.message}
                </p>
                <p className="text-xs text-text-secondary mt-1">
                  {notification?.timestamp}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-4 border-t border-border">
        <Button variant="outline" size="sm" fullWidth>
          View All Notifications
        </Button>
      </div>
    </div>
  );
};

export default SystemNotifications;