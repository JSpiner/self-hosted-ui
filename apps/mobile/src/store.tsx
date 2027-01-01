import { createContext, type ReactNode, useContext, useMemo, useState } from 'react';
import {
  initialPass,
  initialReservations,
  isUnlimitedOn,
  type Pass,
  type Purchase,
  passAfter,
  type Reservation,
  refundsOnCancel,
  sessionById,
  totalOf,
} from './data';

export interface Notifications {
  /** One hour before a booked class. */
  reminder: boolean;
  /** When a seat opens in a class the member waits for. */
  waitlist: boolean;
  /** Events and discounts. */
  marketing: boolean;
}

export interface Receipt extends Purchase {
  total: number;
}

interface Store {
  pass: Pass;
  reservations: Reservation[];
  notifications: Notifications;
  noticeRead: boolean;
  /** The last purchase, for the result screen. */
  receipt: Receipt | null;
  signedIn: boolean;
  /** Takes a seat, and one count unless an unlimited pass covers the day. */
  book: (sessionId: string) => void;
  /** Joins the waiting list. Nothing is taken from the pass until a seat opens. */
  wait: (sessionId: string) => void;
  /** Gives the seat back, and the count too when the class is still far enough away. */
  cancel: (reservationId: string) => void;
  buy: (purchase: Purchase) => void;
  setNotification: (key: keyof Notifications, on: boolean) => void;
  readNotice: () => void;
  signOut: () => void;
  signIn: () => void;
}

const StoreContext = createContext<Store | null>(null);

/**
 * All state lives in memory and resets on reload. In a real project each function here is a request
 * to your server; the screens only know these names, so swapping the inside does not touch them.
 */
export function StoreProvider({ children }: { children: ReactNode }) {
  const [pass, setPass] = useState(initialPass);
  const [reservations, setReservations] = useState(initialReservations);
  const [notifications, setNotifications] = useState<Notifications>({
    reminder: true,
    waitlist: true,
    marketing: false,
  });
  const [noticeRead, setNoticeRead] = useState(false);
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const [signedIn, setSignedIn] = useState(true);

  const store = useMemo<Store>(() => {
    const add = (sessionId: string, status: 'booked' | 'waiting', usedCount: boolean) =>
      setReservations((list) => [...list, { id: `r${list.length + 1}`, sessionId, status, usedCount }]);

    return {
      pass,
      reservations,
      notifications,
      noticeRead,
      receipt,
      signedIn,
      book: (sessionId) => {
        const session = sessionById(sessionId);
        if (!session) return;
        const usedCount = !isUnlimitedOn(pass, session.day);
        add(sessionId, 'booked', usedCount);
        if (usedCount) setPass((current) => ({ ...current, left: current.left - 1 }));
      },
      wait: (sessionId) => add(sessionId, 'waiting', false),
      cancel: (reservationId) => {
        const reservation = reservations.find((item) => item.id === reservationId);
        const session = reservation && sessionById(reservation.sessionId);
        if (!reservation || !session) return;
        if (refundsOnCancel(reservation, session)) setPass((current) => ({ ...current, left: current.left + 1 }));
        setReservations((list) =>
          list.map((item) => (item.id === reservationId ? { ...item, status: 'cancelled' } : item)),
        );
      },
      buy: (purchase) => {
        setPass((current) => passAfter(current, purchase));
        setReceipt({ ...purchase, total: totalOf(purchase) });
      },
      setNotification: (key, on) => setNotifications((current) => ({ ...current, [key]: on })),
      readNotice: () => setNoticeRead(true),
      signOut: () => setSignedIn(false),
      signIn: () => setSignedIn(true),
    };
  }, [pass, reservations, notifications, noticeRead, receipt, signedIn]);

  return <StoreContext value={store}>{children}</StoreContext>;
}

export function useStore() {
  const store = useContext(StoreContext);
  if (!store) throw new Error('useStore must be used inside <StoreProvider>');
  return store;
}
