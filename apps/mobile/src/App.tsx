import { BottomCTA, Button, TopBar } from '@jspiner/self-hosted-ui';
import type { ReactNode } from 'react';
import { Bookings } from './pages/Bookings';
import { Classes } from './pages/Classes';
import { Home } from './pages/Home';
import { More } from './pages/More';
import { PassDone, PassShop } from './pages/PassShop';
import { BookmarkIcon, CalendarIcon, Empty, HomeIcon, MenuIcon } from './parts';
import { type PageId, useRoute } from './route';
import { StoreProvider, useStore } from './store';

const tabs: { id: PageId; label: string; icon: ReactNode }[] = [
  { id: 'home', label: '홈', icon: <HomeIcon /> },
  { id: 'classes', label: '수업', icon: <CalendarIcon /> },
  { id: 'bookings', label: '내 예약', icon: <BookmarkIcon /> },
  { id: 'more', label: '더보기', icon: <MenuIcon /> },
];

function Shell() {
  const route = useRoute();
  const { signedIn, signIn } = useStore();

  if (!signedIn) {
    return (
      <div className="m-app">
        <TopBar title="바위틈 클라이밍" />
        <Empty title="로그아웃했어요">다시 로그인하면 예약과 이용권을 볼 수 있어요.</Empty>
        <BottomCTA className="m-cta">
          <Button size="xl" onClick={signIn}>
            로그인
          </Button>
        </BottomCTA>
      </div>
    );
  }

  // Buying a pass is a task with its own bottom action, so the tab bar steps aside for it.
  const tabbed = route.page !== 'pass';

  return (
    <div className="m-app">
      <main className="m-main" data-tabbed={tabbed || undefined}>
        {route.page === 'home' && <Home />}
        {route.page === 'classes' && <Classes day={route.day} />}
        {route.page === 'bookings' && <Bookings tab={route.tab} />}
        {route.page === 'more' && <More />}
        {route.page === 'pass' && (route.id === 'done' ? <PassDone /> : <PassShop />)}
      </main>
      {tabbed && (
        <nav className="m-tabbar" aria-label="주 메뉴">
          {tabs.map((tab) => (
            <a key={tab.id} href={`#/${tab.id}`} aria-current={tab.id === route.page ? 'page' : undefined}>
              {tab.icon}
              {tab.label}
            </a>
          ))}
        </nav>
      )}
    </div>
  );
}

export function App() {
  return (
    <StoreProvider>
      <Shell />
    </StoreProvider>
  );
}
