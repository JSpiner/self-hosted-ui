import { Button, Card, Field, Table, Text, TextArea, TextInput, useToast } from '@jspiner/self-hosted-ui';
import { useState } from 'react';
import { customerStats, describeItems, describeLines, firstOrderLabel, totalsOf, won } from '../data';
import { Empty, nextSort, PageHead, Panel, SearchIcon, type SortDirection, SortHeader, StatusBadge } from '../parts';
import { go } from '../route';
import { useStore } from '../store';

type SortKey = 'name' | 'orders' | 'paid' | 'last';

export function Customers() {
  const { customers, orders, beans, settings, subscriptions } = useStore();
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<{ key: SortKey; direction: SortDirection }>({
    key: 'last',
    direction: 'descending',
  });

  const keyword = query.trim();
  const rows = customers
    .map((customer) => ({ customer, stats: customerStats(customer, orders, beans, settings) }))
    .filter(({ customer }) => keyword === '' || customer.name.includes(keyword) || customer.phone.includes(keyword))
    .sort((a, b) => {
      const order =
        sort.key === 'name'
          ? a.customer.name.localeCompare(b.customer.name, 'ko')
          : sort.key === 'orders'
            ? a.stats.orders - b.stats.orders
            : sort.key === 'paid'
              ? a.stats.paid - b.stats.paid
              : (a.stats.last?.day ?? 0) - (b.stats.last?.day ?? 0) ||
                (a.stats.last?.time ?? '').localeCompare(b.stats.last?.time ?? '');
      return sort.direction === 'ascending' ? order : -order;
    });

  const header = (key: SortKey, label: string, align?: 'end', first?: SortDirection) => (
    <SortHeader
      label={label}
      align={align}
      direction={sort.key === key ? sort.direction : undefined}
      onSort={() => setSort((current) => nextSort(current, key, first))}
    />
  );

  return (
    <div className="admin-page">
      <PageHead title="고객" description={`${customers.length}명`} />

      <div className="admin-toolbar">
        <TextInput
          className="admin-search"
          aria-label="고객 찾기"
          type="search"
          leading={<SearchIcon />}
          placeholder="이름, 연락처 끝자리"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>

      <Card padding="none">
        {rows.length === 0 ? (
          <Empty title={`'${keyword}'에 맞는 고객이 없어요`}>이름이나 연락처 끝 네 자리로 찾을 수 있어요.</Empty>
        ) : (
          <Table interactive>
            <thead>
              <tr>
                {header('name', '이름', undefined, 'ascending')}
                <th className="admin-wide">첫 주문</th>
                {header('orders', '주문', 'end')}
                {header('paid', '누적 결제', 'end')}
                {header('last', '마지막 주문')}
                <th className="admin-wide">정기배송</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ customer, stats }) => {
                const subscription = subscriptions.find((candidate) => candidate.name === customer.name);
                return (
                  <tr key={customer.id} onClick={() => go(`#/customers/${customer.id}`)}>
                    <th scope="row">
                      <a href={`#/customers/${customer.id}`} onClick={(event) => event.stopPropagation()}>
                        {customer.name}
                      </a>
                    </th>
                    <td className="admin-wide">{firstOrderLabel(customer)}</td>
                    <td data-align="end">{stats.orders}건</td>
                    <td data-align="end">{won(stats.paid)}</td>
                    <td>{stats.last ? `11.${stats.last.day}` : ''}</td>
                    <td className="admin-wide">
                      {subscription ? (
                        subscription.paused ? (
                          <Text level="t6" color="alternative">
                            쉬는 중
                          </Text>
                        ) : (
                          `${subscription.weeks}주마다`
                        )
                      ) : (
                        ''
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </Table>
        )}
      </Card>
    </div>
  );
}

export function CustomerDetail({ id }: { id: string }) {
  const toast = useToast();
  const { customers, orders, beans, settings, subscriptions, setCustomerMemo } = useStore();
  const customer = customers.find((candidate) => candidate.id === id);
  const [memoDraft, setMemoDraft] = useState<string | null>(null);

  if (!customer) {
    return (
      <div className="admin-page">
        <PageHead title="고객을 찾을 수 없어요" back={{ href: '#/customers', label: '고객' }} />
        <Empty title="주소가 바뀌었거나 없는 고객이에요">고객 목록에서 다시 찾아 주세요.</Empty>
      </div>
    );
  }

  const stats = customerStats(customer, orders, beans, settings);
  const subscription = subscriptions.find((candidate) => candidate.name === customer.name);
  const memo = memoDraft ?? customer.memo;

  return (
    <div className="admin-page">
      <PageHead
        back={{ href: '#/customers', label: '고객' }}
        title={customer.name}
        description={`첫 주문 ${firstOrderLabel(customer)} · 주문 ${stats.orders}건 · 누적 ${won(stats.paid)}`}
      />

      <div className="admin-detail">
        <div className="admin-detail-main">
          <Panel title="이번 달 주문" flush>
            {stats.thisMonth.length === 0 ? (
              <Empty title="이번 달에는 주문이 없어요" />
            ) : (
              <Table interactive>
                <thead>
                  <tr>
                    <th>주문</th>
                    <th>결제 시각</th>
                    <th>상품</th>
                    <th data-align="end">결제 금액</th>
                    <th>상태</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.thisMonth.map((order) => (
                    <tr key={order.id} onClick={() => go(`#/orders/${order.id}`)}>
                      <td className="admin-id">{order.id}</td>
                      <td>
                        11.{order.day} {order.time}
                      </td>
                      <th scope="row">
                        <a href={`#/orders/${order.id}`} onClick={(event) => event.stopPropagation()}>
                          {describeItems(order, beans)}
                        </a>
                      </th>
                      <td data-align="end">{won(totalsOf(order, beans, settings).paid)}</td>
                      <td>
                        <StatusBadge status={order.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            )}
          </Panel>
          {customer.pastOrders > 0 && (
            <Text as="p" level="st10" color="alternative">
              지난달까지의 주문 {customer.pastOrders}건은 합계만 남아 있어요.
            </Text>
          )}
        </div>

        <aside className="admin-detail-side">
          <Panel title="연락처">
            <dl className="admin-facts">
              <dt>전화</dt>
              <dd>{customer.phone}</dd>
              <dt>주소</dt>
              <dd>{customer.address}</dd>
              <dt>정기배송</dt>
              <dd>
                {subscription ? (
                  <a href="#/subscriptions">
                    {subscription.paused ? '쉬는 중' : `${subscription.weeks}주마다`} ·{' '}
                    {describeLines(subscription.items, beans)}
                  </a>
                ) : (
                  '없음'
                )}
              </dd>
            </dl>
          </Panel>

          <Card padding="md" className="admin-memo">
            <Field label="메모" description="직원만 볼 수 있어요">
              <TextArea autoGrow rows={2} value={memo} onChange={(event) => setMemoDraft(event.target.value)} />
            </Field>
            {memo !== customer.memo && (
              <div className="admin-actions">
                <Button
                  size="sm"
                  onClick={() => {
                    setCustomerMemo(customer.id, memo);
                    setMemoDraft(null);
                    toast.show({ title: '메모를 저장했어요', type: 'success' });
                  }}
                >
                  메모 저장
                </Button>
                <Button size="sm" variant="outline" onClick={() => setMemoDraft(null)}>
                  되돌리기
                </Button>
              </div>
            )}
          </Card>
        </aside>
      </div>
    </div>
  );
}
