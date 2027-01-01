import { Select, Tabs, TextButton, TextInput } from '@jspiner/self-hosted-ui';
import { useEffect, useState } from 'react';
import {
  byRecent,
  type Conversation,
  inView,
  jobs,
  lastMessage,
  me,
  relativeTime,
  staff,
  type View,
  viewLabel,
  waitedLabel,
} from '../data';
import { Empty, Initial, SearchIcon } from '../parts';
import { open } from '../route';
import { useStore } from '../store';

const chips = [
  { value: 'all', label: '전체' },
  { value: 'unread', label: '안 읽음' },
  { value: 'repairing', label: '수리 중' },
] as const;

type Chip = (typeof chips)[number]['value'];

// The rail is hidden on a small window, so the same views are offered as one control above the list.
const viewItems: { value: View; label: string }[] = [
  ...(['inbox', 'mine', 'waiting', 'resolved'] as const).map((view) => ({ value: view, label: viewLabel(view) })),
  ...staff
    .filter((person) => person.id !== me.id)
    .map((person) => ({ value: `staff:${person.id}` as View, label: `${person.name} 담당` })),
  { value: 'unassigned', label: '담당 없음' },
];

/** Customers with a bike on the stand right now. */
const repairing = new Set(jobs.filter((job) => job.status === 'repairing').map((job) => job.customerId));

const emptyCopy: Record<Chip, { title: string; body: string }> = {
  all: { title: '여기에 해당하는 문의가 없어요', body: '새 문의가 오거나 상태가 바뀌면 여기에 보여요.' },
  unread: { title: '안 읽은 문의가 없어요', body: '전체를 누르면 읽은 문의도 보여요.' },
  repairing: { title: '수리 중인 자전거의 문의가 없어요', body: '수리를 시작한 고객의 문의만 모아 보여요.' },
};

// Keys that already mean something where the focus is: typing, an open menu, a control that arrow keys operate.
const busy =
  'input, textarea, select, [contenteditable], [role="menu"], [role="listbox"], [role="dialog"], [role="alertdialog"], [role="tablist"], [role="combobox"], [aria-haspopup]';

export function List({
  view,
  onViewChange,
  selectedId,
}: {
  view: View;
  onViewChange: (view: View) => void;
  selectedId?: string;
}) {
  const { conversations, customers } = useStore();
  const [query, setQuery] = useState('');
  const [chip, setChip] = useState<Chip>('all');

  const nameOf = (conversation: Conversation) =>
    customers.find((customer) => customer.id === conversation.customerId)?.name ?? '';

  const keyword = query.trim();
  const inCurrentView = conversations.filter((item) => inView(item, view));
  const rows = inCurrentView
    .filter((item) => chip === 'all' || (chip === 'unread' ? item.unread : repairing.has(item.customerId)))
    .filter(
      (item) =>
        keyword === '' ||
        nameOf(item).includes(keyword) ||
        item.messages.some((message) => message.kind !== 'event' && message.text.includes(keyword)) ||
        jobs.some((job) => job.customerId === item.customerId && job.bike.includes(keyword)),
    )
    .sort(byRecent);

  const ids = rows.map((item) => item.id).join(' ');

  // ↑/↓ and j/k walk the rows that are showing, wherever the focus is, unless a control there needs the key.
  useEffect(() => {
    const order = ids === '' ? [] : ids.split(' ');
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
      const step =
        event.key === 'ArrowDown' || event.key === 'j' ? 1 : event.key === 'ArrowUp' || event.key === 'k' ? -1 : 0;
      if (step === 0 || order.length === 0) return;
      if (event.target instanceof Element && event.target.closest(busy)) return;
      event.preventDefault();
      const index = selectedId ? order.indexOf(selectedId) : -1;
      const next = index === -1 ? order[0] : order[Math.min(order.length - 1, Math.max(0, index + step))];
      if (next && next !== selectedId) open(next);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [ids, selectedId]);

  // Keep the selected row in sight when the keyboard or the back button moves it.
  useEffect(() => {
    if (selectedId) document.getElementById(`inbox-row-${selectedId}`)?.scrollIntoView({ block: 'nearest' });
  }, [selectedId]);

  const unread = inCurrentView.filter((item) => item.unread).length;

  return (
    <section className="inbox-list" aria-label={viewLabel(view)}>
      <div className="inbox-list-head">
        <Select
          className="inbox-list-view"
          aria-label="문의 보기"
          items={viewItems}
          value={view}
          onValueChange={onViewChange}
        />
        <TextInput
          aria-label="문의 찾기"
          type="search"
          leading={<SearchIcon />}
          placeholder="이름, 메시지, 자전거"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <Tabs.Root value={chip} onValueChange={(value) => setChip(value as Chip)}>
          <Tabs.List variant="chip" aria-label="문의 거르기">
            {chips.map((item) => (
              <Tabs.Tab key={item.value} value={item.value}>
                {item.label}
                {item.value === 'unread' && unread > 0 && <span className="inbox-chip-count">{unread}</span>}
              </Tabs.Tab>
            ))}
          </Tabs.List>
        </Tabs.Root>
      </div>

      <div className="inbox-list-scroll">
        {rows.length === 0 ? (
          keyword ? (
            <Empty title={`'${keyword}'에 맞는 문의가 없어요`}>
              {viewLabel(view)} 안에서 이름, 메시지, 자전거 이름으로 찾았어요.{' '}
              <TextButton size="sm" underline onClick={() => setQuery('')}>
                검색어 지우기
              </TextButton>
            </Empty>
          ) : (
            <Empty title={emptyCopy[chip].title}>{emptyCopy[chip].body}</Empty>
          )
        ) : (
          <ul className="inbox-rows">
            {rows.map((item) => {
              const last = lastMessage(item);
              const waited = waitedLabel(item);
              return (
                <li key={item.id}>
                  <a
                    id={`inbox-row-${item.id}`}
                    className="inbox-row"
                    href={`#/c/${item.id}`}
                    aria-current={item.id === selectedId ? 'true' : undefined}
                    data-unread={item.unread ? '' : undefined}
                  >
                    <span className="inbox-row-mark">
                      {item.unread && <span className="inbox-sr-only">안 읽음</span>}
                    </span>
                    <span className="inbox-row-line">
                      <span className="inbox-row-name">{nameOf(item)}</span>
                      {last && (
                        <span
                          className="inbox-row-time"
                          data-late={waited ? '' : undefined}
                          title={waited ?? undefined}
                        >
                          {relativeTime(last.at)}
                        </span>
                      )}
                    </span>
                    <span className="inbox-row-line">
                      <span className="inbox-row-preview">
                        {last?.kind === 'note' ? '메모: ' : last?.kind === 'staff' ? '답장: ' : ''}
                        {last?.text}
                      </span>
                      {item.assigneeId ? (
                        <Initial staffId={item.assigneeId} />
                      ) : (
                        <span className="inbox-row-free">담당 없음</span>
                      )}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
