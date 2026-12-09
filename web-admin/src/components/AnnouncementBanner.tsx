import React, { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../services/api';
import { useAuthStore } from '../store/authStore';
import { Bell, X, ShieldAlert, CheckCircle2, ChevronDown, Clock } from 'lucide-react';

interface Announcement {
  id: number;
  message: string;
  created_at: string;
  branch_id: number | null;
}

interface RemoteAccessSession {
  is_active: boolean;
  super_admin?: {
    id: number;
    email: string;
    first_name: string;
    last_name: string;
  };
  branch_name?: string;
  admin_name?: string;
  entered_at?: string;
}

// LocalStorage key for dismissed announcements
const DISMISSED_ANNOUNCEMENTS_KEY = 'dismissed_announcements';
const DISMISSED_REMOTE_ACCESS_KEY = 'dismissed_remote_access';

export default function AnnouncementBanner() {
  const { user } = useAuthStore();
  const [dismissedAnnouncements, setDismissedAnnouncements] = useState<Set<number>>(new Set());
  const [showRemoteAccessAlert, setShowRemoteAccessAlert] = useState(true);
  const [showPastAnnouncements, setShowPastAnnouncements] = useState(false);

  // Load dismissed announcements from localStorage on mount
  useEffect(() => {
    try {
      const dismissed = localStorage.getItem(DISMISSED_ANNOUNCEMENTS_KEY);
      if (dismissed) {
        setDismissedAnnouncements(new Set(JSON.parse(dismissed)));
      }

      const dismissedRemote = localStorage.getItem(DISMISSED_REMOTE_ACCESS_KEY);
      if (dismissedRemote === 'true') {
        setShowRemoteAccessAlert(false);
      }
    } catch (error) {
      console.error('Failed to load dismissed notifications:', error);
    }
  }, []);

  const { data: announcementsData } = useQuery({
    queryKey: ['announcements'],
    queryFn: () => apiClient.get('/announcements.php'),
    refetchInterval: 60000, // Refetch every minute
  });

  const { data: remoteAccessData } = useQuery({
    queryKey: ['remote-access', user?.branch_id],
    queryFn: () => apiClient.get(`/check-remote-access.php?branch_id=${user?.branch_id}`),
    refetchInterval: 10000, // Refetch every 10 seconds
    enabled: !!user?.branch_id,
  });

  const announcements: Announcement[] = Array.isArray(announcementsData?.data) ? announcementsData.data : [];
  const remoteAccess: RemoteAccessSession = remoteAccessData?.data || { is_active: false };

  // Reset remote access alert when session ends
  useEffect(() => {
    if (!remoteAccess.is_active && !showRemoteAccessAlert) {
      localStorage.removeItem(DISMISSED_REMOTE_ACCESS_KEY);
      setShowRemoteAccessAlert(true);
    }
  }, [remoteAccess.is_active, showRemoteAccessAlert]);

  const dismissAnnouncement = (id: number) => {
    const newDismissed = new Set([...dismissedAnnouncements, id]);
    setDismissedAnnouncements(newDismissed);
    try {
      localStorage.setItem(DISMISSED_ANNOUNCEMENTS_KEY, JSON.stringify([...newDismissed]));
    } catch (error) {
      console.error('Failed to save dismissed announcement:', error);
    }
  };

  const dismissRemoteAccessAlert = () => {
    setShowRemoteAccessAlert(false);
    try {
      localStorage.setItem(DISMISSED_REMOTE_ACCESS_KEY, 'true');
    } catch (error) {
      console.error('Failed to save dismissed remote access:', error);
    }
  };

  const activeAnnouncements = announcements.filter((a) => !dismissedAnnouncements.has(a.id));
  const pastAnnouncements = announcements.filter((a) => dismissedAnnouncements.has(a.id));

  const unreadCount = activeAnnouncements.length;

  if (activeAnnouncements.length === 0 && !remoteAccess.is_active && pastAnnouncements.length === 0) {
    return null;
  }

  return (
    <>
      {/* Fixed Notification Icon in Header */}
      {(activeAnnouncements.length > 0 || pastAnnouncements.length > 0) && (
        <div className="fixed top-20 right-6 z-40">
          <button
            type="button"
            onClick={() => setShowPastAnnouncements(!showPastAnnouncements)}
            className="relative flex h-12 w-12 items-center justify-center rounded-full border border-stone-200 bg-white shadow-lg hover:bg-stone-50 transition"
            title="View announcements"
          >
            <Bell className="h-5 w-5 text-stone-600" />
            {unreadCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Past Announcements Dropdown */}
          {showPastAnnouncements && (
            <div className="absolute right-0 top-14 w-96 max-h-96 overflow-y-auto rounded-2xl border border-stone-200 bg-white shadow-xl">
              <div className="sticky top-0 border-b border-stone-200 bg-white p-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-stone-900">Announcements</h3>
                  <button
                    type="button"
                    onClick={() => setShowPastAnnouncements(false)}
                    className="rounded-lg p-1 hover:bg-stone-100 transition"
                  >
                    <X className="h-4 w-4 text-stone-600" />
                  </button>
                </div>
              </div>

              <div className="p-4 space-y-3">
                {activeAnnouncements.length > 0 && (
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">New</p>
                    {activeAnnouncements.map((announcement) => (
                      <div key={announcement.id} className="rounded-xl border border-amber-200 bg-amber-50 p-3">
                        <p className="text-sm text-stone-800 whitespace-pre-line">{announcement.message}</p>
                        <div className="mt-2 flex items-center justify-between">
                          <p className="text-xs text-stone-500">
                            {new Date(announcement.created_at).toLocaleString()}
                          </p>
                          <button
                            type="button"
                            onClick={() => dismissAnnouncement(announcement.id)}
                            className="text-xs font-semibold text-amber-700 hover:text-amber-800"
                          >
                            Dismiss
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {pastAnnouncements.length > 0 && (
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-stone-500 flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      Past
                    </p>
                    {pastAnnouncements.map((announcement) => (
                      <div key={announcement.id} className="rounded-xl border border-stone-200 bg-stone-50 p-3">
                        <p className="text-sm text-stone-600 whitespace-pre-line">{announcement.message}</p>
                        <p className="mt-2 text-xs text-stone-400">
                          {new Date(announcement.created_at).toLocaleString()}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {activeAnnouncements.length === 0 && pastAnnouncements.length === 0 && (
                  <p className="text-center text-sm text-stone-500">No announcements</p>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Banner for Active Alerts */}
      <div className="fixed top-0 left-0 right-0 z-50 space-y-2 p-4">
        {/* Remote Access Alert */}
        {remoteAccess.is_active && showRemoteAccessAlert && (
          <div className="mx-auto max-w-4xl rounded-xl border-2 border-red-200 bg-red-50 p-4 shadow-lg">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-100">
                <ShieldAlert className="h-5 w-5 text-red-600" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-red-900">Super Admin Remote Access Active</h3>
                  <span className="rounded-full bg-red-200 px-2 py-0.5 text-xs font-semibold text-red-800 animate-pulse">
                    LIVE
                  </span>
                </div>
                <p className="mt-1 text-sm text-red-700">
                  Super Admin <strong>{remoteAccess.super_admin?.first_name} {remoteAccess.super_admin?.last_name}</strong> ({remoteAccess.super_admin?.email}) is currently remotely accessing this branch dashboard.
                </p>
                <p className="mt-1 text-xs text-red-600">
                  Started at {remoteAccess.entered_at ? new Date(remoteAccess.entered_at).toLocaleString() : 'Unknown time'}
                </p>
              </div>
              <button
                type="button"
                onClick={dismissRemoteAccessAlert}
                className="shrink-0 rounded-lg p-1 hover:bg-red-100 transition"
                title="Dismiss"
              >
                <X className="h-4 w-4 text-red-600" />
              </button>
            </div>
          </div>
        )}

        {/* Active Announcement Banners (only show if not using dropdown view) */}
        {!showPastAnnouncements && activeAnnouncements.map((announcement) => (
          <div
            key={announcement.id}
            className="mx-auto max-w-4xl rounded-xl border border-amber-200 bg-amber-50 p-4 shadow-lg"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-100">
                <Bell className="h-5 w-5 text-amber-600" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-amber-900">Announcement from Super Admin</h3>
                  <span className="rounded-full bg-amber-200 px-2 py-0.5 text-xs font-semibold text-amber-800">
                    NEW
                  </span>
                </div>
                <p className="mt-1 text-sm text-amber-800 whitespace-pre-line">{announcement.message}</p>
                <p className="mt-1 text-xs text-amber-600">
                  Posted at {new Date(announcement.created_at).toLocaleString()}
                </p>
              </div>
              <button
                type="button"
                onClick={() => dismissAnnouncement(announcement.id)}
                className="shrink-0 rounded-lg p-1 hover:bg-amber-100 transition"
                title="Dismiss"
              >
                <X className="h-4 w-4 text-amber-600" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
