// Offline storage utilities using localForage
// Helps save data when internet is unavailable

import localforage from 'localforage';

// Configure localForage
localforage.config({
  name: 'SmartTrash',
  storeName: 'offline_data',
  description: 'Offline storage for SmartTrash PWA'
});

// Save a pickup request when offline
export const saveOfflineRequest = async (requestData) => {
  try {
    const offlineRequests = await localforage.getItem('pendingRequests') || [];
    offlineRequests.push({
      ...requestData,
      timestamp: Date.now(),
      synced: false
    });
    await localforage.setItem('pendingRequests', offlineRequests);
    return true;
  } catch (error) {
    console.error('Error saving offline request:', error);
    return false;
  }
};

// Get all pending offline requests
export const getPendingRequests = async () => {
  try {
    return await localforage.getItem('pendingRequests') || [];
  } catch (error) {
    console.error('Error getting pending requests:', error);
    return [];
  }
};

// Clear synced requests
export const clearSyncedRequests = async () => {
  try {
    await localforage.setItem('pendingRequests', []);
    return true;
  } catch (error) {
    console.error('Error clearing synced requests:', error);
    return false;
  }
};

// Check if online
export const isOnline = () => {
  return navigator.onLine;
};
