import { toast } from 'sonner';

/**
 * I5 — 5-second Undo Toast for fast, reversible staff actions
 * (bay release, triage dismiss, handover save)
 */
export function notifyWithUndo(message: string, onUndo: () => void) {
  toast(message, {
    duration: 5000,
    action: {
      label: 'Undo',
      onClick: onUndo,
    },
  });
}

/**
 * M10 — Sync & Offline Status Toast (4s auto-dismiss, no shake)
 */
export function notifySyncStatus(status: 'live' | 'reconnecting' | 'offline') {
  if (status === 'offline') {
    toast.warning('Offline mode active — cases queuing via SMS fallback', { duration: 4000 });
  } else if (status === 'live') {
    toast.success('Live telemetry mesh synced', { duration: 4000 });
  }
}
