import { createContext, type ReactNode, useContext, useMemo, useState } from 'react';
import {
  type Conversation,
  type Customer,
  initialConversations,
  initialCustomers,
  type Message,
  me,
  now,
  staffName,
} from './data';

interface Store {
  conversations: Conversation[];
  customers: Customer[];
  /** A reply goes to the customer; a note stays with the staff. Either one clears the unread mark. */
  send: (id: string, kind: 'staff' | 'note', text: string) => void;
  assign: (id: string, staffId: string | null) => void;
  resolve: (id: string) => void;
  reopen: (id: string) => void;
  /** Takes back a `resolve` as if it had not happened, for the toast's 되돌리기. */
  undoResolve: (id: string) => void;
  markRead: (id: string) => void;
  markUnread: (id: string) => void;
  /** Removes the conversation from every list. */
  reportSpam: (id: string) => void;
  setCustomerMemo: (customerId: string, memo: string) => void;
}

const StoreContext = createContext<Store | null>(null);

// "Now" is frozen, so each new message is stamped one second after the previous one to keep its order.
let ticks = 0;
const stamp = (kind: Message['kind'], text: string): Message => {
  ticks += 1;
  return { id: `n${ticks}`, kind, at: now + ticks * 1000, text, authorId: me.id };
};

/**
 * All state lives in memory and resets on reload. In a real project each function here is a request
 * to your server; the panes only know these names, so swapping the inside does not touch them.
 */
export function StoreProvider({ children }: { children: ReactNode }) {
  const [conversations, setConversations] = useState(initialConversations);
  const [customers, setCustomers] = useState(initialCustomers);

  const store = useMemo<Store>(() => {
    const update = (id: string, change: (conversation: Conversation) => Partial<Conversation>) =>
      setConversations((list) => list.map((item) => (item.id === id ? { ...item, ...change(item) } : item)));

    // The message is stamped before the update, because React may run an updater twice.
    const append = (id: string, message: Message, rest: Partial<Conversation> = {}) =>
      update(id, (conversation) => ({ ...rest, messages: [...conversation.messages, message] }));

    return {
      conversations,
      customers,
      send: (id, kind, text) => append(id, stamp(kind, text), { unread: false }),
      assign: (id, staffId) =>
        append(
          id,
          stamp(
            'event',
            staffId
              ? `${me.name} 님이 담당을 ${staffName(staffId)} 님으로 바꿨어요`
              : `${me.name} 님이 담당을 비웠어요`,
          ),
          { assigneeId: staffId },
        ),
      resolve: (id) => append(id, stamp('event', `${me.name} 님이 해결로 표시했어요`), { status: 'resolved' }),
      reopen: (id) => append(id, stamp('event', `${me.name} 님이 다시 열었어요`), { status: 'open' }),
      undoResolve: (id) =>
        update(id, (conversation) => {
          // Drop the line `resolve` wrote, unless something else has happened since.
          const last = conversation.messages.at(-1);
          const wroteLast = last?.kind === 'event' && last.text.endsWith('해결로 표시했어요');
          return { status: 'open', messages: wroteLast ? conversation.messages.slice(0, -1) : conversation.messages };
        }),
      markRead: (id) => update(id, () => ({ unread: false })),
      markUnread: (id) => update(id, () => ({ unread: true })),
      reportSpam: (id) => setConversations((list) => list.filter((item) => item.id !== id)),
      setCustomerMemo: (customerId, memo) =>
        setCustomers((list) => list.map((item) => (item.id === customerId ? { ...item, memo } : item))),
    };
  }, [conversations, customers]);

  return <StoreContext value={store}>{children}</StoreContext>;
}

export function useStore() {
  const store = useContext(StoreContext);
  if (!store) throw new Error('useStore must be used inside <StoreProvider>');
  return store;
}
