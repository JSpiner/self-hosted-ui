import { createContext, type ReactNode, useContext, useMemo, useState } from 'react';
import {
  type Bean,
  type Customer,
  greenFor,
  initialBeans,
  initialCustomers,
  initialMembers,
  initialOrders,
  initialSubscriptions,
  type Member,
  type Notifications,
  type Order,
  roundUp100,
  type Subscription,
  type SubscriptionWeeks,
  shippingFee,
  today,
} from './data';

export interface ShopSettings {
  pickupTime: string;
  fee: number;
  freeFrom: number;
  /** Warn when a bean's green stock falls below this many kilograms. */
  lowStockKg: number;
}

interface Store {
  orders: Order[];
  beans: Bean[];
  members: Member[];
  customers: Customer[];
  subscriptions: Subscription[];
  settings: ShopSettings;
  notifications: Notifications;
  /** paid → preparing */
  accept: (ids: string[]) => void;
  /** preparing → shipping. Takes the roasted beans out of the green stock. */
  ship: (id: string, carrier: string, tracking: string) => void;
  complete: (id: string) => void;
  cancel: (id: string, refund: string) => void;
  setMemo: (id: string, memo: string) => void;
  restock: (beanId: string, grams: number) => void;
  setSelling: (beanId: string, selling: boolean) => void;
  saveSettings: (settings: ShopSettings) => void;
  invite: (member: Omit<Member, 'id'>) => void;
  removeMember: (id: number) => void;
  setCustomerMemo: (id: string, memo: string) => void;
  setPaused: (id: string, paused: boolean) => void;
  /** Leaves out the next box and moves the date one cycle later. */
  skipNext: (id: string) => void;
  setWeeks: (id: string, weeks: SubscriptionWeeks) => void;
  setNotification: (key: keyof Notifications, on: boolean) => void;
}

const StoreContext = createContext<Store | null>(null);

const now = () => {
  const date = new Date();
  const two = (value: number) => String(value).padStart(2, '0');
  return `${today.month}.${today.day} ${two(date.getHours())}:${two(date.getMinutes())}`;
};

/**
 * All state lives in memory and resets on reload. In a real project each function here is a request
 * to your server; the screens only know these names, so swapping the inside does not touch them.
 */
export function StoreProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState(initialOrders);
  const [beans, setBeans] = useState(initialBeans);
  const [members, setMembers] = useState(initialMembers);
  const [customers, setCustomers] = useState(initialCustomers);
  const [subscriptions, setSubscriptions] = useState(initialSubscriptions);
  const [notifications, setNotifications] = useState<Notifications>({
    newOrder: true,
    lowStock: true,
    dailySummary: false,
  });
  const [settings, setSettings] = useState<ShopSettings>({ pickupTime: '15:00', ...shippingFee, lowStockKg: 2 });

  const store = useMemo<Store>(() => {
    const update = (ids: string[], change: (order: Order) => Partial<Order>, text: string) =>
      setOrders((list) =>
        list.map((order) =>
          ids.includes(order.id)
            ? { ...order, ...change(order), history: [...order.history, { at: now(), text }] }
            : order,
        ),
      );

    const updateSubscription = (id: string, change: (subscription: Subscription) => Partial<Subscription>) =>
      setSubscriptions((list) =>
        list.map((subscription) =>
          subscription.id === id ? { ...subscription, ...change(subscription) } : subscription,
        ),
      );

    return {
      orders,
      beans,
      members,
      customers,
      subscriptions,
      settings,
      notifications,
      accept: (ids) => update(ids, () => ({ status: 'preparing' }), '준비를 시작했어요'),
      ship: (id, carrier, tracking) => {
        const order = orders.find((candidate) => candidate.id === id);
        if (order) {
          setBeans((list) =>
            list.map((bean) => {
              const roasted = order.items
                .filter((line) => line.beanId === bean.id)
                .reduce((sum, line) => sum + line.size * line.quantity, 0);
              return roasted === 0
                ? bean
                : { ...bean, greenGrams: Math.max(0, bean.greenGrams - roundUp100(greenFor(roasted))) };
            }),
          );
        }
        update([id], () => ({ status: 'shipping', carrier, tracking }), `보냈어요 · ${carrier} ${tracking}`);
      },
      complete: (id) => update([id], () => ({ status: 'done' }), '배송이 끝났어요'),
      cancel: (id, refund) => update([id], () => ({ status: 'cancelled' }), `취소하고 ${refund}을 환불했어요`),
      setMemo: (id, memo) => setOrders((list) => list.map((order) => (order.id === id ? { ...order, memo } : order))),
      restock: (beanId, grams) =>
        setBeans((list) =>
          list.map((bean) => (bean.id === beanId ? { ...bean, greenGrams: bean.greenGrams + grams } : bean)),
        ),
      setSelling: (beanId, selling) =>
        setBeans((list) => list.map((bean) => (bean.id === beanId ? { ...bean, selling } : bean))),
      saveSettings: setSettings,
      invite: (member) => setMembers((list) => [...list, { ...member, id: Date.now() }]),
      removeMember: (id) => setMembers((list) => list.filter((member) => member.id !== id)),
      setCustomerMemo: (id, memo) =>
        setCustomers((list) => list.map((customer) => (customer.id === id ? { ...customer, memo } : customer))),
      setPaused: (id, paused) => updateSubscription(id, () => ({ paused })),
      skipNext: (id) =>
        updateSubscription(id, (subscription) => ({ nextInDays: subscription.nextInDays + subscription.weeks * 7 })),
      setWeeks: (id, weeks) => updateSubscription(id, () => ({ weeks })),
      setNotification: (key, on) => setNotifications((current) => ({ ...current, [key]: on })),
    };
  }, [orders, beans, members, customers, subscriptions, settings, notifications]);

  return <StoreContext value={store}>{children}</StoreContext>;
}

export function useStore() {
  const store = useContext(StoreContext);
  if (!store) throw new Error('useStore must be used inside <StoreProvider>');
  return store;
}
