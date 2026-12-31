import { applyTheme, IconButton, SegmentedControl, Text, type Theme, Tooltip } from '@jspiner/self-hosted-ui';
import { useEffect, useState } from 'react';
import { Dashboard } from './pages/Dashboard';
import { Members } from './pages/Members';
import { Orders } from './pages/Orders';
import { Settings } from './pages/Settings';

const pages = [
  { id: 'dashboard', label: '대시보드', render: () => <Dashboard /> },
  { id: 'orders', label: '주문', render: () => <Orders /> },
  { id: 'members', label: '구성원', render: () => <Members /> },
  { id: 'settings', label: '설정', render: () => <Settings /> },
] as const;

type PageId = (typeof pages)[number]['id'];

// The page lives in the URL hash, so a reload or a shared link opens the same page on any static host.
const readHash = (): PageId => pages.find((page) => `#/${page.id}` === window.location.hash)?.id ?? 'dashboard';

const themes = [
  { value: 'system', label: '시스템' },
  { value: 'light', label: '라이트' },
  { value: 'dark', label: '다크' },
] as const;

export function App() {
  const [pageId, setPageId] = useState<PageId>(readHash);
  const [theme, setTheme] = useState<Theme>('system');

  useEffect(() => {
    const onHashChange = () => setPageId(readHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => applyTheme(theme), [theme]);

  const page = pages.find((item) => item.id === pageId) ?? pages[0];

  return (
    <div className="admin">
      <aside className="admin-side">
        <Text as="div" level="t5" weight="bold" color="strong" className="admin-brand">
          샘플 어드민
        </Text>
        <nav aria-label="주 메뉴" className="admin-nav">
          {pages.map((item) => (
            <a key={item.id} href={`#/${item.id}`} aria-current={item.id === pageId ? 'page' : undefined}>
              {item.label}
            </a>
          ))}
        </nav>
      </aside>
      <div className="admin-main">
        <header className="admin-header">
          <Text as="h1" level="t2" weight="bold" color="strong">
            {page.label}
          </Text>
          <div className="admin-header-actions">
            <SegmentedControl aria-label="테마" size="sm" items={themes} value={theme} onValueChange={setTheme} />
            <Tooltip content="소스 보기">
              <IconButton
                aria-label="소스 보기"
                onClick={() =>
                  window.open('https://github.com/JSpiner/self-hosted-ui/tree/main/apps/admin', '_blank', 'noopener')
                }
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="m8 7-5 5 5 5M16 7l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </IconButton>
            </Tooltip>
          </div>
        </header>
        <main className="admin-content">{page.render()}</main>
      </div>
    </div>
  );
}
