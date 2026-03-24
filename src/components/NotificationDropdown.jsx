import React, { useState, useRef, useEffect } from "react";
import { FaBell, FaSyringe, FaInfoCircle, FaExclamationTriangle, FaTimes, FaTrash, FaCheckDouble, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import {
  useNotifications,
  useMarkNotificationRead,
  useMarkAllNotificationsRead,
  useDeleteNotification,
  useDeleteAllReadNotifications,
} from "../store/hooks/notification-hook";
import "./NotificationDropdown.css";

function NotificationDropdown({ darkMode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [page, setPage] = useState(0);
  const dropdownRef = useRef(null);
  const size = 10;

  const { data, isLoading, isError } = useNotifications(page, size, true);
  const markRead = useMarkNotificationRead();
  const markAllRead = useMarkAllNotificationsRead();
  const deleteOne = useDeleteNotification();
  const deleteAllRead = useDeleteAllReadNotifications();

  const notifications = Array.isArray(data?.content) ? data.content : [];
  const totalPages = data?.totalPages ?? 1;
  const unreadCount = data?.unreadCount ?? 0;
  const hasReadMessages = notifications.some((n) => n.read);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getIcon = (message) => {
    const msg = (message || "").toLowerCase();
    if (msg.includes("vaccination") || msg.includes("vaccine")) return <FaSyringe className="notif-icon notif-icon-vaccine" />;
    if (msg.includes("alert") || msg.includes("warning")) return <FaExclamationTriangle className="notif-icon notif-icon-warning" />;
    return <FaInfoCircle className="notif-icon notif-icon-info" />;
  };

  const formatTime = (dateStr) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    const diffHrs = Math.floor(diffMins / 60);
    if (diffHrs < 24) return `${diffHrs}h ago`;
    const diffDays = Math.floor(diffHrs / 24);
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  const badgeCount = unreadCount > 0 ? unreadCount : 0;

  return (
    <div className="notif-wrapper" ref={dropdownRef}>
      <div
        className="header-icon-wrapper"
        onClick={() => setIsOpen(!isOpen)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") setIsOpen(!isOpen);
        }}
      >
        <FaBell className="header-icon" />
        {badgeCount > 0 && (
          <span className="notification-badge">
            {badgeCount > 99 ? "99+" : badgeCount}
          </span>
        )}
      </div>

      {isOpen && (
        <div className={`notif-dropdown ${darkMode ? "dark-mode" : ""}`}>
          <div className="notif-header">
            <h3 className="notif-title">Notifications</h3>
            <div className="notif-header-actions">
              {unreadCount > 0 && (
                <button
                  className="notif-action-btn"
                  title="Mark all as read"
                  onClick={() => markAllRead.mutate()}
                  disabled={markAllRead.isPending}
                >
                  <FaCheckDouble />
                </button>
              )}
              {hasReadMessages && (
                <button
                  className="notif-action-btn notif-action-btn-danger"
                  title="Clear all read"
                  onClick={() => deleteAllRead.mutate()}
                  disabled={deleteAllRead.isPending}
                >
                  <FaTrash />
                </button>
              )}
              <button className="notif-close-btn" onClick={() => setIsOpen(false)}>
                <FaTimes />
              </button>
            </div>
          </div>

          <div className="notif-body">
            {isLoading && (
              <div className="notif-loading">
                <div className="notif-spinner" />
                <p>Loading notifications...</p>
              </div>
            )}

            {isError && (
              <div className="notif-empty">
                <FaExclamationTriangle className="notif-empty-icon notif-icon-warning" />
                <p>Failed to load notifications</p>
              </div>
            )}

            {!isLoading && !isError && notifications.length === 0 && (
              <div className="notif-empty">
                <FaBell className="notif-empty-icon" />
                <p>No notifications yet</p>
              </div>
            )}

            {!isLoading && !isError && notifications.map((notif) => (
              <div
                key={notif.notificationId}
                className={`notif-item ${!notif.read ? "notif-unread" : ""}`}
                onClick={() => {
                  if (!notif.read) markRead.mutate(notif.notificationId);
                }}
              >
                <div className="notif-item-icon">
                  {getIcon(notif.message)}
                </div>
                <div className="notif-item-content">
                  <div className="notif-item-message-row">
                    <p className="notif-item-message">{notif.message}</p>
                    {!notif.read && <span className="notif-new-badge">NEW</span>}
                  </div>
                  <span className="notif-item-time">
                    {formatTime(notif.createdAt)}
                  </span>
                </div>
                {notif.read && (
                  <button
                    className="notif-delete-btn"
                    title="Delete"
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteOne.mutate(notif.notificationId);
                    }}
                  >
                    <FaTrash />
                  </button>
                )}
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="notif-footer">
              <button
                className="notif-page-btn"
                disabled={page === 0}
                onClick={() => setPage((p) => Math.max(0, p - 1))}
              >
                <FaChevronLeft />
              </button>
              <span className="notif-page-info">
                {page + 1} / {totalPages}
              </span>
              <button
                className="notif-page-btn"
                disabled={page >= totalPages - 1}
                onClick={() => setPage((p) => p + 1)}
              >
                <FaChevronRight />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default NotificationDropdown;
