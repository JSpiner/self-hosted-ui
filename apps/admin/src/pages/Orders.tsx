import {
  Badge,
  Button,
  Checkbox,
  ConfirmDialog,
  IconButton,
  Menu,
  SegmentedControl,
  Table,
  Text,
  TextInput,
  useToast,
} from '@jspiner/self-hosted-ui';
import { useMemo, useState } from 'react';
import { initialOrders, type OrderStatus, orderStatusColor, orderStatusLabel, won } from '../data';

const filters = [
  { value: 'all', label: '전체' },
  { value: 'paid', label: '결제 완료' },
  { value: 'shipping', label: '배송 중' },
  { value: 'done', label: '배송 완료' },
  { value: 'cancelled', label: '취소' },
] as const;

type Filter = (typeof filters)[number]['value'];

const pageSize = 8;

export function Orders() {
  const toast = useToast();
  const [orders, setOrders] = useState(initialOrders);
  const [filter, setFilter] = useState<Filter>('all');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());
  const [confirming, setConfirming] = useState<string[] | null>(null);

  const visible = useMemo(() => {
    const keyword = query.trim();
    return orders.filter(
      (order) =>
        (filter === 'all' || order.status === filter) &&
        (keyword === '' ||
          order.customer.includes(keyword) ||
          order.product.includes(keyword) ||
          order.id.includes(keyword)),
    );
  }, [orders, filter, query]);

  const pageCount = Math.max(1, Math.ceil(visible.length / pageSize));
  const current = Math.min(page, pageCount - 1);
  const rows = visible.slice(current * pageSize, (current + 1) * pageSize);
  const selectedOnPage = rows.filter((order) => selected.has(order.id)).length;

  const toggle = (id: string, checked: boolean) =>
    setSelected((previous) => {
      const next = new Set(previous);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });

  const toggleAll = (checked: boolean) =>
    setSelected((previous) => {
      const next = new Set(previous);
      for (const order of rows) {
        if (checked) next.add(order.id);
        else next.delete(order.id);
      }
      return next;
    });

  const setStatus = (id: string, status: OrderStatus) => {
    setOrders((list) => list.map((order) => (order.id === id ? { ...order, status } : order)));
    toast.show({ title: `${id} 주문을 '${orderStatusLabel[status]}'(으)로 바꿨어요`, type: 'success' });
  };

  const remove = (ids: string[]) => {
    setOrders((list) => list.filter((order) => !ids.includes(order.id)));
    setSelected((previous) => new Set([...previous].filter((id) => !ids.includes(id))));
    toast.show({ title: `주문 ${ids.length}건을 삭제했어요`, type: 'success' });
  };

  return (
    <section className="admin-card">
      <div className="admin-toolbar">
        <SegmentedControl
          aria-label="주문 상태"
          size="sm"
          items={filters}
          value={filter}
          onValueChange={(value) => {
            setFilter(value);
            setPage(0);
          }}
        />
        <div className="admin-toolbar-end">
          {selected.size > 0 && (
            <Button size="md" variant="weak" color="danger" onClick={() => setConfirming([...selected])}>
              {selected.size}건 삭제
            </Button>
          )}
          <TextInput
            aria-label="주문 검색"
            type="search"
            placeholder="고객, 상품, 주문 번호"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(0);
            }}
          />
        </div>
      </div>

      {rows.length === 0 ? (
        <div className="admin-empty">
          <Text as="p" level="t5" weight="semibold" color="normal">
            조건에 맞는 주문이 없어요
          </Text>
          <Text as="p" level="t6" color="alternative">
            검색어나 상태를 바꿔 보세요.
          </Text>
        </div>
      ) : (
        <Table>
          <thead>
            <tr>
              <th>
                <Checkbox
                  aria-label="이 페이지의 주문 모두 선택"
                  size="sm"
                  checked={selectedOnPage === rows.length}
                  indeterminate={selectedOnPage > 0 && selectedOnPage < rows.length}
                  onChange={(event) => toggleAll(event.target.checked)}
                />
              </th>
              <th>주문 번호</th>
              <th>날짜</th>
              <th>고객</th>
              <th>상품</th>
              <th data-align="end">금액</th>
              <th>상태</th>
              <th>
                <span className="admin-sr-only">행동</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((order) => (
              <tr key={order.id}>
                <td>
                  <Checkbox
                    aria-label={`${order.id} 선택`}
                    size="sm"
                    checked={selected.has(order.id)}
                    onChange={(event) => toggle(order.id, event.target.checked)}
                  />
                </td>
                <th scope="row">{order.id}</th>
                <td>{order.date}</td>
                <td>{order.customer}</td>
                <td>{order.product}</td>
                <td data-align="end">{won(order.amount)}</td>
                <td>
                  <Badge color={orderStatusColor[order.status]}>{orderStatusLabel[order.status]}</Badge>
                </td>
                <td data-align="end">
                  <Menu.Root>
                    <Menu.Trigger render={<IconButton aria-label={`${order.id} 더보기`} size="sm" />}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <circle cx="5" cy="12" r="1.8" />
                        <circle cx="12" cy="12" r="1.8" />
                        <circle cx="19" cy="12" r="1.8" />
                      </svg>
                    </Menu.Trigger>
                    <Menu.Content align="end">
                      <Menu.Item onClick={() => setStatus(order.id, 'shipping')}>배송 시작</Menu.Item>
                      <Menu.Item onClick={() => setStatus(order.id, 'done')}>배송 완료 처리</Menu.Item>
                      <Menu.Item onClick={() => setStatus(order.id, 'cancelled')}>주문 취소</Menu.Item>
                      <Menu.Separator />
                      <Menu.Item tone="danger" onClick={() => setConfirming([order.id])}>
                        삭제
                      </Menu.Item>
                    </Menu.Content>
                  </Menu.Root>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}

      <div className="admin-pagination">
        <Text level="t6" color="alternative">
          {visible.length}건 중 {rows.length === 0 ? 0 : current * pageSize + 1}–{current * pageSize + rows.length}
        </Text>
        <div className="admin-toolbar-end">
          <Button
            size="sm"
            variant="weak"
            color="neutral"
            disabled={current === 0}
            onClick={() => setPage(current - 1)}
          >
            이전
          </Button>
          <Button
            size="sm"
            variant="weak"
            color="neutral"
            disabled={current >= pageCount - 1}
            onClick={() => setPage(current + 1)}
          >
            다음
          </Button>
        </div>
      </div>

      <ConfirmDialog
        open={confirming !== null}
        onOpenChange={(open) => !open && setConfirming(null)}
        title={`주문 ${confirming?.length ?? 0}건을 삭제할까요?`}
        description="삭제한 주문은 되돌릴 수 없어요."
        confirmLabel="삭제"
        tone="danger"
        onConfirm={() => confirming && remove(confirming)}
      />
    </section>
  );
}
