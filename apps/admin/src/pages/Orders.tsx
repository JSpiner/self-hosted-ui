import { Button, Card, Checkbox, Table, Tabs, Text, TextInput, useToast } from '@jspiner/self-hosted-ui';
import { useState } from 'react';
import { describeItems, isLate, type Order, totalsOf, waitingLabel, won } from '../data';
import { Empty, Lines, PageHead, SearchIcon, StatusBadge } from '../parts';
import { go } from '../route';
import { useStore } from '../store';

const tabs = [
  { value: 'paid', label: '새 주문', counted: true },
  { value: 'preparing', label: '준비 중', counted: true },
  { value: 'shipping', label: '배송 중', counted: true },
  { value: 'closed', label: '완료·취소', counted: false },
  { value: 'all', label: '전체', counted: false },
] as const;

type TabId = (typeof tabs)[number]['value'];

const inTab = (order: Order, tab: TabId) =>
  tab === 'all' || (tab === 'closed' ? order.status === 'done' || order.status === 'cancelled' : order.status === tab);

const emptyCopy: Record<TabId, { title: string; body: string }> = {
  paid: { title: '새 주문을 모두 확인했어요', body: '주문이 들어오면 여기에 쌓여요.' },
  preparing: { title: '준비 중인 주문이 없어요', body: '새 주문에서 준비를 시작하면 여기로 와요.' },
  shipping: { title: '배송 중인 주문이 없어요', body: '송장 번호를 입력한 주문이 여기로 와요.' },
  closed: { title: '끝난 주문이 아직 없어요', body: '배송이 끝났거나 취소한 주문이 여기에 남아요.' },
  all: { title: '주문이 아직 없어요', body: '첫 주문이 들어오면 여기에 보여요.' },
};

export function Orders({ tab: tabFromUrl }: { tab?: string }) {
  const toast = useToast();
  const { orders, beans, settings, accept } = useStore();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());

  const tab = tabs.find((item) => item.value === tabFromUrl)?.value ?? 'paid';
  const keyword = query.trim();
  const rows = orders
    .filter((order) => inTab(order, tab))
    .filter(
      (order) =>
        keyword === '' ||
        order.id.includes(keyword) ||
        order.name.includes(keyword) ||
        order.tracking?.includes(keyword) ||
        describeItems(order, beans).includes(keyword),
    );

  // Only new orders are handled several at a time, so only that tab has checkboxes.
  const selectable = tab === 'paid';
  const picked = rows.filter((order) => selected.has(order.id));

  const toggle = (ids: string[], checked: boolean) =>
    setSelected((previous) => {
      const next = new Set(previous);
      for (const id of ids) {
        if (checked) next.add(id);
        else next.delete(id);
      }
      return next;
    });

  const start = () => {
    accept(picked.map((order) => order.id));
    toast.show({ title: `주문 ${picked.length}건의 준비를 시작했어요`, type: 'success' });
    setSelected(new Set());
  };

  const lastColumn = tab === 'shipping' ? '송장' : tab === 'paid' || tab === 'preparing' ? '결제한 날' : '상태';

  return (
    <div className="admin-page">
      <PageHead
        title="주문"
        action={
          selectable && (
            <Button disabled={picked.length === 0} onClick={start}>
              {picked.length > 0 ? `${picked.length}건 준비 시작` : '준비 시작'}
            </Button>
          )
        }
      />

      <Tabs.Root
        value={tab}
        onValueChange={(value) => {
          setSelected(new Set());
          go(`#/orders?tab=${value}`);
        }}
      >
        <div className="admin-toolbar">
          <Tabs.List variant="pill">
            {tabs.map((item) => {
              const count = item.counted ? orders.filter((order) => inTab(order, item.value)).length : 0;
              return (
                <Tabs.Tab key={item.value} value={item.value}>
                  {item.label}
                  {count > 0 && <span className="admin-tab-count">{count}</span>}
                </Tabs.Tab>
              );
            })}
          </Tabs.List>
          <TextInput
            className="admin-search"
            variant="pill"
            aria-label="주문 찾기"
            type="search"
            leading={<SearchIcon />}
            placeholder="주문 번호, 받는 분, 원두, 송장 번호"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>

        <Tabs.Panel value={tab} className="admin-tab-panel">
          <Card padding="none">
            {rows.length === 0 ? (
              keyword ? (
                <Empty title={`'${keyword}'에 맞는 주문이 없어요`}>
                  이 탭 안에서만 찾았어요. 다른 상태의 주문이라면 전체 탭에서 찾아보세요.
                </Empty>
              ) : (
                <Empty title={emptyCopy[tab].title}>{emptyCopy[tab].body}</Empty>
              )
            ) : (
              <Table interactive>
                <thead>
                  <tr>
                    {selectable && (
                      <th className="admin-check">
                        <Checkbox
                          aria-label="보이는 주문 모두 선택"
                          size="sm"
                          checked={picked.length === rows.length}
                          indeterminate={picked.length > 0 && picked.length < rows.length}
                          onChange={(event) =>
                            toggle(
                              rows.map((order) => order.id),
                              event.target.checked,
                            )
                          }
                        />
                      </th>
                    )}
                    <th>받는 분</th>
                    <th>상품</th>
                    <th className="admin-wide">결제 시각</th>
                    <th data-align="end">결제 금액</th>
                    <th>{lastColumn}</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((order) => (
                    <tr
                      key={order.id}
                      aria-selected={selected.has(order.id) || undefined}
                      onClick={() => go(`#/orders/${order.id}`)}
                    >
                      {selectable && (
                        // biome-ignore lint/a11y/useKeyWithClickEvents: only stops the row's click; the checkbox inside handles keys itself
                        <td className="admin-check" onClick={(event) => event.stopPropagation()}>
                          <Checkbox
                            aria-label={`주문 ${order.id} 선택`}
                            size="sm"
                            checked={selected.has(order.id)}
                            onChange={(event) => toggle([order.id], event.target.checked)}
                          />
                        </td>
                      )}
                      <th scope="row">
                        <Lines
                          title={
                            <a href={`#/orders/${order.id}`} onClick={(event) => event.stopPropagation()}>
                              {order.name}
                            </a>
                          }
                          sub={`주문 ${order.id}${order.subscription ? ' · 정기배송' : ''}`}
                        />
                      </th>
                      <td>{describeItems(order, beans)}</td>
                      <td className="admin-wide">
                        11.{order.day} {order.time}
                      </td>
                      <td data-align="end">
                        <Text level="t6" weight="medium" color="strong">
                          {won(totalsOf(order, beans, settings).paid)}
                        </Text>
                      </td>
                      <td>
                        {tab === 'shipping' ? (
                          `${order.carrier} ${order.tracking}`
                        ) : tab === 'paid' || tab === 'preparing' ? (
                          isLate(order) ? (
                            <Text level="t6" weight="medium" color="negative">
                              {waitingLabel(order)}
                            </Text>
                          ) : (
                            waitingLabel(order)
                          )
                        ) : (
                          <StatusBadge status={order.status} />
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            )}
          </Card>
        </Tabs.Panel>
      </Tabs.Root>
    </div>
  );
}
