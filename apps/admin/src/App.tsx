import { applyTheme, SegmentedControl, Text, type Theme } from '@jspiner/self-hosted-ui';
import { useEffect, useState } from 'react';
import { Beans } from './pages/Beans';
import { CustomerDetail, Customers } from './pages/Customers';
import { OrderDetail } from './pages/OrderDetail';
import { Orders } from './pages/Orders';
import { Sales } from './pages/Sales';
import { Settings } from './pages/Settings';
import { Subscriptions } from './pages/Subscriptions';
import { Today } from './pages/Today';
import { type PageId, useRoute } from './route';
import { useStore } from './store';

const icon = (path: string) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    aria-hidden="true"
  >
    <path d={path} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const icons: Record<PageId, string> = {
  today: 'M8 3v3m8-3v3M4 9h16M6 5h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z',
  orders: 'M4 7.5 12 3l8 4.5v9L12 21l-8-4.5v-9Zm0 0 8 4.5m0 0 8-4.5M12 12v9',
  beans: 'M12 3c4.5 0 7 4 7 9s-2.5 9-7 9-7-4-7-9 2.5-9 7-9Zm1.5 0c-3 3.5 1 6.5-1.5 9s1.5 5.5-1.5 9',
  subscriptions: 'M4 12a8 8 0 0 1 13.7-5.7L20 8m0-4v4h-4m4 4a8 8 0 0 1-13.7 5.7L4 16m0 4v-4h4',
  customers: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8c.8-3.5 3.6-5 7-5s6.2 1.5 7 5',
  sales: 'M5 20V10m7 10V4m7 16v-7',
  settings: 'M4 7h9m4 0h3M4 17h3m4 0h9M15 5v4M9 15v4',
};

const themes = [
  { value: 'system', label: '자동' },
  { value: 'light', label: '밝게' },
  { value: 'dark', label: '어둡게' },
] as const;

export function App() {
  const route = useRoute();
  const { orders, members } = useStore();
  const [theme, setTheme] = useState<Theme>('system');

  useEffect(() => applyTheme(theme), [theme]);

  const owner = members.find((member) => member.role === 'owner');
  const newOrders = orders.filter((order) => order.status === 'paid').length;

  const nav: { id: PageId; label: string; count?: number }[] = [
    { id: 'today', label: '오늘' },
    { id: 'orders', label: '주문', count: newOrders },
    { id: 'subscriptions', label: '정기배송' },
    { id: 'customers', label: '고객' },
    { id: 'beans', label: '원두' },
    { id: 'sales', label: '매출' },
    { id: 'settings', label: '설정' },
  ];

  return (
    <div className="admin">
      <aside className="admin-side">
        <div className="admin-brand">
          <span className="admin-mark" aria-hidden="true">
            밤
          </span>
          <Text level="t6" weight="semibold" color="strong">
            밤골 로스터리
          </Text>
        </div>
        <nav aria-label="주 메뉴" className="admin-nav">
          {nav.map((item) => (
            <a key={item.id} href={`#/${item.id}`} aria-current={item.id === route.page ? 'page' : undefined}>
              {icon(icons[item.id])}
              <span className="admin-nav-label">{item.label}</span>
              {item.count ? (
                <span className="admin-nav-count">
                  {item.count}
                  <span className="admin-sr-only">건의 새 주문</span>
                </span>
              ) : null}
            </a>
          ))}
        </nav>
        <div className="admin-side-foot">
          <div className="admin-me">
            <span className="admin-avatar" aria-hidden="true">
              {owner?.name.slice(0, 1)}
            </span>
            <span className="admin-lines">
              <span className="admin-lines-title">{owner?.name}</span>
              <span className="admin-lines-sub">대표</span>
            </span>
          </div>
          <SegmentedControl
            aria-label="화면 밝기"
            size="sm"
            fullWidth
            items={themes}
            value={theme}
            onValueChange={setTheme}
          />
          <a href="https://github.com/JSpiner/self-hosted-ui/tree/main/apps/admin" target="_blank" rel="noreferrer">
            이 화면의 소스 보기
          </a>
        </div>
      </aside>
      <main className="admin-main">
        {route.page === 'today' && <Today />}
        {route.page === 'orders' &&
          (route.id ? <OrderDetail key={route.id} id={route.id} /> : <Orders tab={route.tab} />)}
        {route.page === 'subscriptions' && <Subscriptions />}
        {route.page === 'customers' && (route.id ? <CustomerDetail key={route.id} id={route.id} /> : <Customers />)}
        {route.page === 'beans' && <Beans />}
        {route.page === 'sales' && <Sales />}
        {route.page === 'settings' && <Settings />}
      </main>
    </div>
  );
}
