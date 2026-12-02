import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { properties } from '../data/properties';
import {
  initialUser,
  initialTours,
  initialConversations,
  initialNotifications,
} from '../data/marketplaceData';

const AppContext = createContext(null);

export const DEFAULT_FILTERS = {
  minPrice: '',
  maxPrice: '',
  beds: 'Any',
  baths: 'Any',
  propertyType: 'All',
  minSqft: '',
  minLot: '',
  yearBuilt: '',
  parking: 'Any',
  pool: false,
  petFriendly: false,
};

const STORAGE_SAVED = 'keystone_saved_ids_v1';
const STORAGE_COLLECTIONS = 'keystone_collections_v1';

export function AppProvider({ children }) {
  const [listingMode, setListingMode] = useState('sale');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('San Francisco, CA');
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  // Persisted Saved Properties
  const [savedIds, setSavedIds] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_SAVED);
      return raw ? JSON.parse(raw) : ['prop-101', 'prop-103', 'prop-105'];
    } catch {
      return ['prop-101', 'prop-103', 'prop-105'];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SAVED, JSON.stringify(savedIds));
    } catch {
      // ignore storage errors
    }
  }, [savedIds]);

  // Persisted Collections
  const [collections, setCollections] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_COLLECTIONS);
      return raw
        ? JSON.parse(raw)
        : [
            { id: 'col-1', name: 'Weekend Favorites', propertyIds: ['prop-101', 'prop-103'] },
            { id: 'col-2', name: 'Urban Rentals', propertyIds: ['prop-105'] },
          ];
    } catch {
      return [{ id: 'col-1', name: 'Weekend Favorites', propertyIds: ['prop-101'] }];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_COLLECTIONS, JSON.stringify(collections));
    } catch {
      // ignore
    }
  }, [collections]);

  const [compareIds, setCompareIds] = useState(['prop-101', 'prop-103']);
  const [tours, setTours] = useState(initialTours);
  const [conversations, setConversations] = useState(initialConversations);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [user, setUser] = useState(initialUser);
  const [settings, setSettings] = useState({
    pushAlerts: true,
    priceDrops: true,
    tourReminders: true,
    locationAccess: true,
    shareActivity: false,
    theme: 'Light',
  });

  const [toast, setToast] = useState(null);

  const showToast = useCallback((message) => {
    setToast(message);
    setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2600);
  }, []);

  const toggleSaved = useCallback(
    (propertyId) => {
      setSavedIds((prev) => {
        const exists = prev.includes(propertyId);
        const next = exists ? prev.filter((id) => id !== propertyId) : [propertyId, ...prev];
        showToast(exists ? 'Removed from Saved' : 'Saved to your favorites');
        return next;
      });
    },
    [showToast]
  );

  const toggleCompare = useCallback(
    (propertyId) => {
      setCompareIds((prev) => {
        if (prev.includes(propertyId)) {
          return prev.filter((id) => id !== propertyId);
        }
        if (prev.length >= 3) {
          showToast('You can compare up to 3 properties at a time');
          return prev;
        }
        return [...prev, propertyId];
      });
    },
    [showToast]
  );

  const createCollection = useCallback(
    (name) => {
      if (!name.trim()) return;
      setCollections((prev) => [
        ...prev,
        { id: `col-${Date.now()}`, name: name.trim(), propertyIds: [] },
      ]);
      showToast(`Created collection "${name.trim()}"`);
    },
    [showToast]
  );

  const addTour = useCallback(
    (tourInput) => {
      const newTour = {
        id: `tour-${Date.now()}`,
        status: 'Upcoming',
        ...tourInput,
      };
      setTours((prev) => [newTour, ...prev]);
    },
    []
  );

  const cancelTour = useCallback(
    (tourId) => {
      setTours((prev) => prev.filter((t) => t.id !== tourId));
      showToast('Tour request cancelled');
    },
    [showToast]
  );

  const rescheduleTour = useCallback(
    (tourId, newDate, newTime) => {
      setTours((prev) =>
        prev.map((t) =>
          t.id === tourId ? { ...t, date: newDate, time: newTime, status: 'Upcoming' } : t
        )
      );
      showToast(`Tour rescheduled to ${newDate} at ${newTime}`);
    },
    [showToast]
  );

  const sendMessage = useCallback((convId, text) => {
    if (!text.trim()) return;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setConversations((prev) =>
      prev.map((c) =>
        c.id === convId
          ? {
              ...c,
              lastUpdated: 'Just now',
              unread: false,
              messages: [
                ...c.messages,
                { id: `m-${Date.now()}`, sender: 'user', text: text.trim(), time: now },
              ],
            }
          : c
      )
    );
  }, []);

  const markNotificationRead = useCallback((id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }, []);

  const markAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    showToast('All notifications marked as read');
  }, [showToast]);

  const markConversationRead = useCallback((convId) => {
    setConversations((prev) =>
      prev.map((c) => (c.id === convId ? { ...c, unread: false } : c))
    );
  }, []);

  const markAllMessagesRead = useCallback(() => {
    setConversations((prev) => prev.map((c) => ({ ...c, unread: false })));
    showToast('All messages marked as read');
  }, [showToast]);

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
  }, []);

  const value = {
    properties,
    listingMode,
    setListingMode,
    searchQuery,
    setSearchQuery,
    selectedCity,
    setSelectedCity,
    filters,
    setFilters,
    resetFilters,
    savedIds,
    toggleSaved,
    collections,
    createCollection,
    compareIds,
    toggleCompare,
    tours,
    addTour,
    cancelTour,
    rescheduleTour,
    conversations,
    sendMessage,
    markConversationRead,
    markAllMessagesRead,
    notifications,
    markNotificationRead,
    markAllRead,
    user,
    setUser,
    settings,
    setSettings,
    toast,
    showToast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
