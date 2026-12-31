import { applyTheme, SegmentedControl, Text, type Theme } from '@jspiner/self-hosted-ui';
import { useEffect, useState } from 'react';
import { Beans } from './pages/Beans';
import { OrderDetail } from './pages/OrderDetail';
import { Orders } from './pages/Orders';
import { Settings } from './pages/Settings';
import { Today } from './pages/Today';
import { type PageId, useRoute } from './route';
import { useStore } from './store';

const themes = [
  { value: 'system', label: '자동' },
  { value: 'light', label: '밝게' },
  { value: 'dark', label: '어둡게' },
] as const;

export function App() {
  const route = useRoute();
  const { orders } = useStore();
  const [theme, setTheme] = useState<Theme>('system');

  useEffect(() => applyTheme(theme), [theme]);

  const newOrders = orders.filter((order) => order.status === 'paid').length;

  const nav: { id: PageId; label: string; count?: number }[] = [
    { id: 'today', label: '오늘' },
    { id: 'orders', label: '주문', count: newOrders },
    { id: 'beans', label: '원두' },
    { id: 'settings', label: '설정' },
  ];

  return (
    <div className="admin">
      <aside className="admin-side">
        <Text as="div" level="t5" weight="bold" color="strong" className="admin-brand">
          밤골 로스터리
        </Text>
        <nav aria-label="주 메뉴" className="admin-nav">
          {nav.map((item) => (
            <a key={item.id} href={`#/${item.id}`} aria-current={item.id === route.page ? 'page' : undefined}>
              {item.label}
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
        {route.page === 'beans' && <Beans />}
        {route.page === 'settings' && <Settings />}
      </main>
    </div>
  );
}
