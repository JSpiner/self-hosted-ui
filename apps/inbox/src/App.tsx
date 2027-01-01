import { applyTheme, type Theme } from '@jspiner/self-hosted-ui';
import { useEffect, useState } from 'react';
import { byRecent, inView, type View } from './data';
import { Detail } from './panes/Detail';
import { List } from './panes/List';
import { Rail } from './panes/Rail';
import { Thread } from './panes/Thread';
import { Empty, media, useMedia } from './parts';
import { replace, useRoute } from './route';
import { StoreProvider, useStore } from './store';

export function App() {
  return (
    <StoreProvider>
      <Shell />
    </StoreProvider>
  );
}

function Shell() {
  const route = useRoute();
  const { conversations, customers } = useStore();
  const [view, setView] = useState<View>('inbox');
  const [theme, setTheme] = useState<Theme>('system');
  const split = useMedia(media.split);
  const wide = useMedia(media.wide);
  // The customer column starts open where it fits beside the thread and closed where it would cover it.
  const [detail, setDetail] = useState({ wide: true, narrow: false });

  useEffect(() => applyTheme(theme), [theme]);

  // With the list and the thread side by side an empty thread is wasted room, so the newest conversation opens.
  useEffect(() => {
    if (!split || route.id) return;
    const newest = conversations.filter((item) => inView(item, 'inbox')).sort(byRecent)[0];
    if (newest) replace(newest.id);
  }, [split, route.id, conversations]);

  const conversation = conversations.find((item) => item.id === route.id);
  const customer = customers.find((item) => item.id === conversation?.customerId);
  const detailOpen = wide ? detail.wide : detail.narrow;
  const toggleDetail = () =>
    setDetail((current) => (wide ? { ...current, wide: !current.wide } : { ...current, narrow: !current.narrow }));

  return (
    <div
      className="inbox"
      data-open={route.id ? '' : undefined}
      data-detail={conversation && detailOpen ? '' : undefined}
    >
      <Rail view={view} onViewChange={setView} theme={theme} onThemeChange={setTheme} />
      <List view={view} onViewChange={setView} selectedId={route.id} />
      <main className="inbox-main">
        {conversation && customer ? (
          <Thread
            key={conversation.id}
            conversation={conversation}
            customer={customer}
            detailOpen={detailOpen}
            onToggleDetail={toggleDetail}
          />
        ) : route.id ? (
          <Empty title={`문의 ${route.id}번을 찾을 수 없어요`}>
            해결했거나 스팸으로 신고한 문의일 수 있어요. <a href="#/">받은 문의로 돌아가기</a>
          </Empty>
        ) : (
          <Empty title="열어 볼 문의가 없어요">새 문의가 오면 목록 맨 위에 보여요.</Empty>
        )}
      </main>
      {conversation && customer && detailOpen && (
        <Detail key={customer.id} customer={customer} channel={conversation.channel} onClose={toggleDetail} />
      )}
    </div>
  );
}
