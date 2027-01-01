import { SegmentedControl, Text, type Theme } from '@jspiner/self-hosted-ui';
import { inView, me, staff, type View } from '../data';
import { useStore } from '../store';

const views: { view: View; label: string; unit: string }[] = [
  { view: 'inbox', label: '받은 문의', unit: '건' },
  { view: 'mine', label: '내 담당', unit: '건' },
  { view: 'waiting', label: '답변 대기', unit: '건이 답을 기다려요' },
  { view: 'resolved', label: '해결됨', unit: '건' },
];

// "내 담당" already covers the person using the screen.
const people: { view: View; label: string }[] = [
  ...staff
    .filter((person) => person.id !== me.id)
    .map((person) => ({ view: `staff:${person.id}` as View, label: person.name })),
  { view: 'unassigned', label: '담당 없음' },
];

const themes = [
  { value: 'system', label: '자동' },
  { value: 'light', label: '밝게' },
  { value: 'dark', label: '어둡게' },
] as const;

export function Rail({
  view,
  onViewChange,
  theme,
  onThemeChange,
}: {
  view: View;
  onViewChange: (view: View) => void;
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
}) {
  const { conversations } = useStore();
  const count = (target: View) => conversations.filter((item) => inView(item, target)).length;

  const item = (target: View, label: string, unit = '건') => {
    const total = count(target);
    return (
      <button
        key={target}
        type="button"
        aria-current={target === view ? 'true' : undefined}
        onClick={() => onViewChange(target)}
      >
        <span className="inbox-nav-label">{label}</span>
        {total > 0 && (
          <span className="inbox-nav-count">
            {total}
            <span className="inbox-sr-only">{unit}</span>
          </span>
        )}
      </button>
    );
  };

  return (
    <aside className="inbox-rail">
      <div className="inbox-brand">
        <span className="inbox-mark" aria-hidden="true">
          두
        </span>
        <Text level="t6" weight="semibold" color="strong">
          두바퀴 공방
        </Text>
      </div>
      <nav aria-label="문의 보기" className="inbox-nav">
        {views.map((entry) => item(entry.view, entry.label, entry.unit))}
      </nav>
      <nav aria-label="담당자별 보기" className="inbox-nav">
        <Text as="h2" level="t7" color="alternative" className="inbox-nav-title">
          담당자
        </Text>
        {people.map((entry) => item(entry.view, entry.label))}
      </nav>
      <div className="inbox-rail-foot">
        <div className="inbox-me">
          <span className="inbox-initial" aria-hidden="true">
            {me.name.slice(0, 1)}
          </span>
          <span className="inbox-me-name">{me.name}</span>
          <span className="inbox-me-role">{me.role}</span>
        </div>
        <SegmentedControl
          aria-label="화면 밝기"
          size="sm"
          fullWidth
          items={themes}
          value={theme}
          onValueChange={onThemeChange}
        />
        <a href="https://github.com/JSpiner/self-hosted-ui/tree/main/apps/inbox" target="_blank" rel="noreferrer">
          이 화면의 소스 보기
        </a>
      </div>
    </aside>
  );
}
