'use client';

import { createContext, useCallback, useContext, useRef, useState } from 'react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toast, setToast] = useState({ msg: '', type: '', show: false });
  const timerRef = useRef(null);

  const showToast = useCallback((msg, type = '') => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setToast({ msg, type, show: true });
    timerRef.current = setTimeout(() => {
      setToast((t) => ({ ...t, show: false }));
    }, 3200);
  }, []);

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      <div
        className={`fixed bottom-8 right-8 z-[9999] max-w-[300px] border px-6 py-4 text-sm font-body transition-all duration-300 bg-panel text-bone ${
          toast.show ? 'translate-y-0 opacity-100' : 'translate-y-32 opacity-0'
        } ${
          toast.type === 'success'
            ? 'border-success'
            : toast.type === 'error'
            ? 'border-danger'
            : 'border-heat'
        }`}
      >
        {toast.msg}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}
