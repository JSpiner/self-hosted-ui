import {
  Collapse,
  ConfirmDialog,
  Divider,
  ListRow,
  SectionHeader,
  Switch,
  TopBar,
  useToast,
} from '@jspiner/self-hosted-ui';
import { useId, useState } from 'react';
import { dateLabel, member, passSummary, rules, upcomingOf } from '../data';
import { ChevronDownIcon } from '../parts';
import { type Notifications, useStore } from '../store';

/** One rule that opens in place. The chevron turns when it opens, which `ListRow`'s own chevron does not do. */
function Rule({ title, body }: { title: string; body: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <>
      <button
        type="button"
        className="m-rule"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((value) => !value)}
      >
        {title}
        <ChevronDownIcon />
      </button>
      <Collapse open={open} id={id}>
        <p className="m-rule-body">{body}</p>
      </Collapse>
    </>
  );
}

export function More() {
  const toast = useToast();
  const { pass, reservations, notifications, setNotification, signOut } = useStore();
  const [leaving, setLeaving] = useState(false);

  const waiting = upcomingOf(reservations).filter(({ reservation }) => reservation.status === 'waiting').length;

  // A switch applies at once. A toast follows only when the change has a consequence the member should know.
  const toggle = (key: keyof Notifications, on: boolean) => {
    setNotification(key, on);
    if (key === 'waitlist' && !on && waiting > 0) {
      toast.show({
        title: '대기 알림을 껐어요',
        description: `대기 중인 수업 ${waiting}개에 자리가 나도 알림이 가지 않아요`,
      });
    }
    if (key === 'marketing') {
      toast.show(`${dateLabel(0)}에 이벤트 알림 수신을 ${on ? '동의했어요' : '거부했어요'}`);
    }
  };

  return (
    <>
      <TopBar title="더보기" />
      <ListRow
        leading={
          <span className="m-avatar" aria-hidden="true">
            {member.name.slice(0, 1)}
          </span>
        }
        title={member.name}
        description={`${member.phone} · ${member.since}`}
      />
      <ListRow title="이용권 구매" trailing={passSummary(pass)} href="#/pass" />

      <Divider variant="section" />
      <SectionHeader title="알림" />
      <ListRow
        title="수업 알림"
        description="예약한 수업 1시간 전에 알려요"
        trailing={
          <Switch
            size="lg"
            aria-label="수업 알림"
            checked={notifications.reminder}
            onChange={(event) => toggle('reminder', event.target.checked)}
          />
        }
      />
      <ListRow
        title="대기 알림"
        description="대기한 수업에 자리가 나면 알려요"
        trailing={
          <Switch
            size="lg"
            aria-label="대기 알림"
            checked={notifications.waitlist}
            onChange={(event) => toggle('waitlist', event.target.checked)}
          />
        }
      />
      <ListRow
        title="이벤트 알림"
        description="할인과 대회 소식을 보내요"
        trailing={
          <Switch
            size="lg"
            aria-label="이벤트 알림"
            checked={notifications.marketing}
            onChange={(event) => toggle('marketing', event.target.checked)}
          />
        }
      />

      <Divider variant="section" />
      <SectionHeader title="이용 규칙" />
      {rules.map((rule) => (
        <Rule key={rule.title} title={rule.title} body={rule.body} />
      ))}

      <Divider variant="section" />
      <ListRow title="로그아웃" chevron={false} onClick={() => setLeaving(true)} />

      <ConfirmDialog
        open={leaving}
        onOpenChange={setLeaving}
        title="로그아웃할까요?"
        description="예약한 수업은 그대로 있어요. 수업 알림은 다시 로그인할 때까지 오지 않아요."
        confirmLabel="로그아웃"
        cancelLabel="닫기"
        onConfirm={signOut}
      />
    </>
  );
}
