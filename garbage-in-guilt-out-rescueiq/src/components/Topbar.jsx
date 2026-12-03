
import React, { useState } from "react";
import {
  Menu,
  Bell,
  CheckCircle2,
  Clock3,
  X,
  CheckCheck,
  Inbox
} from "lucide-react";

import { navItems } from "../data/initialData";

function Topbar({
  active,
  setMobileOpen,
  showNotice,
  notifications = []
}) {
  const [panelOpen, setPanelOpen] = useState(false);
  const [readIds, setReadIds] = useState([]);

  const unreadCount = notifications.filter(
    item => !item.read && !readIds.includes(item.id)
  ).length;

  function markAsRead(id) {
    setReadIds(current =>
      current.includes(id) ? current : [...current, id]
    );
  }

  function markAllAsRead() {
    setReadIds(notifications.map(item => item.id));
  }

  return (
    <header className="topbar">

      <button
        className="icon-button menu-toggle"
        onClick={() => setMobileOpen(true)}
        aria-label="Open menu"
      >
        <Menu size={21} />
      </button>

      <div className="breadcrumb">
        Workspace <span>/</span>
        <strong>
          {navItems.find(n => n.id === active)?.label || "Overview"}
        </strong>
      </div>

      <div className="top-actions">

        <div className="status-pill">
          <span />
          Demo environment
        </div>

        <div className="notification-wrapper">

          <button
            className="icon-button notification"
            onClick={() => setPanelOpen(current => !current)}
            aria-label="Open notifications"
            aria-expanded={panelOpen}
          >
            <Bell size={19} />

            {unreadCount > 0 && (
              <i className="notification-dot">
                {unreadCount > 9 ? "9+" : unreadCount}
              </i>
            )}
          </button>

          {panelOpen && (
            <div className="notification-panel">

              <div className="notification-header">
                <div>
                  <h3>Notifications</h3>
                  <span>
                    {unreadCount} unread notifications
                  </span>
                </div>

                <button
                  className="notification-close"
                  onClick={() => setPanelOpen(false)}
                  aria-label="Close notifications"
                >
                  <X size={17} />
                </button>
              </div>

              {notifications.length > 0 && (
                <button
                  className="mark-all-button"
                  onClick={markAllAsRead}
                >
                  <CheckCheck size={14} />
                  Mark all as read
                </button>
              )}

              <div className="notification-list">

                {notifications.length === 0 ? (
                  <div className="notification-empty">
                    <Inbox size={32} />
                    <strong>You're all caught up!</strong>
                    <span>
                      Confirmed NGO matches will appear here.
                    </span>
                  </div>
                ) : (
                  notifications.map(item => {
                    const isRead =
                      item.read || readIds.includes(item.id);

                    return (
                      <div
                        className={`notification-item ${
                          isRead ? "read" : "unread"
                        }`}
                        key={item.id}
                      >
                        <div className="notification-icon">
                          <CheckCircle2 size={18} />
                        </div>

                        <div className="notification-content">
                          <strong>{item.title}</strong>

                          <p>{item.message}</p>

                          <span className="notification-meta">
                            <Clock3 size={12} />
                            {item.date}
                          </span>

                          {!isRead && (
                            <button
                              className="mark-read-button"
                              onClick={() => markAsRead(item.id)}
                            >
                              Mark as read
                            </button>
                          )}
                        </div>

                        {!isRead && (
                          <span className="unread-indicator" />
                        )}
                      </div>
                    );
                  })
                )}

              </div>

              <div className="notification-footer">
                TRINOVA · Food redistribution updates
              </div>

            </div>
          )}

        </div>

        <div className="top-avatar">T</div>

      </div>
    </header>
  );
}

export default Topbar;
