import React, { useState } from 'react';
import { Bell, Trophy, Flame, Target, X } from 'lucide-react';
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Link } from 'react-router-dom';

interface Notification {
  id: string;
  type: 'quiz' | 'streak' | 'leaderboard';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  link?: string;
}

const NotificationBell = () => {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'quiz',
      title: 'New Physics Quiz Available',
      message: 'Test your knowledge on Newton\'s Laws of Motion',
      timestamp: '2 hours ago',
      read: false,
    },
    {
      id: '2',
      type: 'streak',
      title: 'Maintain Your Streak!',
      message: 'Complete a quiz today to keep your 3-day streak',
      timestamp: '5 hours ago',
      read: false,
    },
    {
      id: '3',
      type: 'leaderboard',
      title: 'Leaderboard Update',
      message: 'You\'ve moved up to #5 in the Physics category',
      timestamp: '1 day ago',
      read: true,
      link: '/leaderboard',
    },
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const getNotificationIcon = (type: Notification['type']) => {
    switch (type) {
      case 'quiz':
        return <Trophy className="h-4 w-4 text-quiz-primary" />;
      case 'streak':
        return <Flame className="h-4 w-4 text-orange-500" />;
      case 'leaderboard':
        return <Target className="h-4 w-4 text-blue-500" />;
      default:
        return <Bell className="h-4 w-4" />;
    }
  };

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(notification =>
      notification.id === id ? { ...notification, read: true } : notification
    ));
  };

  const clearAll = () => {
    setNotifications(notifications.map(notification => ({ ...notification, read: true })));
  };

  const renderNotification = (notification: Notification) => {
    const content = (
      <div
        className={`flex items-start gap-3 p-2 rounded-lg ${
          !notification.read ? 'bg-accent/50' : ''
        }`}
      >
        <div className="mt-1">
          {getNotificationIcon(notification.type)}
        </div>
        <div className="flex-1 space-y-1">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium">{notification.title}</p>
            {!notification.read && (
              <Button
                variant="ghost"
                size="icon"
                className="h-4 w-4"
                onClick={(e) => {
                  e.stopPropagation();
                  markAsRead(notification.id);
                }}
              >
                <X className="h-3 w-3" />
              </Button>
            )}
          </div>
          <p className="text-sm text-muted-foreground">
            {notification.message}
          </p>
          <p className="text-xs text-muted-foreground">
            {notification.timestamp}
          </p>
        </div>
      </div>
    );

    if (notification.link) {
      return (
        <Link
          key={notification.id}
          to={notification.link}
          className="block"
          onClick={() => markAsRead(notification.id)}
        >
          {content}
        </Link>
      );
    }

    return <div key={notification.id}>{content}</div>;
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <Badge
              variant="destructive"
              className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
            >
              {unreadCount}
            </Badge>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80">
        <div className="flex items-center justify-between p-2 border-b">
          <h3 className="font-semibold">Notifications</h3>
          {unreadCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              className="text-xs"
              onClick={clearAll}
            >
              Mark all as read
            </Button>
          )}
        </div>
        <ScrollArea className="h-[300px]">
          <div className="space-y-2 p-2">
            {notifications.length === 0 ? (
              <div className="text-center py-4 text-muted-foreground">
                No notifications
              </div>
            ) : (
              notifications.map(renderNotification)
            )}
          </div>
        </ScrollArea>
        {notifications.length > 0 && (
          <div className="p-2 border-t">
            <Button variant="ghost" className="w-full">
              View all notifications
            </Button>
          </div>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default NotificationBell; 