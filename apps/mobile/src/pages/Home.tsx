import {
  AnimatedNumber,
  BottomSheet,
  Button,
  Divider,
  ListRow,
  ProgressBar,
  SectionHeader,
  Text,
  TextButton,
  TopBar,
} from '@jspiner/self-hosted-ui';
import { useState } from 'react';
import {
  bookingState,
  dateLabel,
  isUnlimitedOn,
  notice,
  type Pass,
  programs,
  sessionsOn,
  timeRange,
  upcomingOf,
} from '../data';
import { Empty, SessionRow, SessionSheet } from '../parts';
import { go } from '../route';
import { useStore } from '../store';

/** What the member has to spend: the figure every booking depends on, with the way to spend it right under. */
function PassBlock({ pass }: { pass: Pass }) {
  const unlimited = isUnlimitedOn(pass, 0);
  const empty = !unlimited && pass.left === 0;
  const extras = [pass.shoes && '암벽화 대여', pass.locker && '사물함'].filter(Boolean).join(' · ');

  return (
    <section className="m-pass" aria-label="내 이용권">
      <div className="m-pass-head">
        <Text level="t6" color="alternative">
          {unlimited ? '1개월 자유 이용권' : empty ? '이용권' : pass.name}
        </Text>
        {!empty && (
          <TextButton color="neutral" onClick={() => go('#/pass')}>
            이용권 구매
          </TextButton>
        )}
      </div>
      <Text as="p" level="t3" weight="semibold" color="strong">
        {unlimited ? (
          `${dateLabel(pass.unlimitedUntil ?? 0)}까지 횟수 제한 없이 이용해요`
        ) : empty ? (
          '남은 이용권이 없어요'
        ) : (
          <>
            <AnimatedNumber value={pass.left} />회 남았어요
          </>
        )}
      </Text>
      {!unlimited && !empty && (
        <ProgressBar
          className="m-pass-bar"
          aria-label="남은 횟수"
          color="brand"
          size="sm"
          value={pass.left}
          max={pass.total}
        />
      )}
      <Text as="p" level="t6" color="alternative">
        {unlimited
          ? pass.left > 0
            ? `횟수권 ${pass.left}회는 그대로 남아 있어요`
            : '수업을 예약해도 횟수가 줄지 않아요'
          : empty
            ? '이용권을 구매하면 수업을 예약할 수 있어요'
            : `${pass.total}회 중 ${pass.total - pass.left}회 사용 · ${dateLabel(pass.countsUntil)}까지`}
        {extras && !empty ? ` · ${extras} 포함` : ''}
      </Text>
      <Button className="m-pass-action" size="lg" fullWidth onClick={() => go(empty ? '#/pass' : '#/classes')}>
        {empty ? '이용권 구매' : '수업 예약'}
      </Button>
    </section>
  );
}

export function Home() {
  const { pass, reservations, noticeRead, readNotice } = useStore();
  const [openId, setOpenId] = useState<string | null>(null);
  const [noticeOpen, setNoticeOpen] = useState(false);

  const mine = upcomingOf(reservations).filter(({ session }) => session.day === 0);
  // Only classes the member can still act on: a seat to take or a list to wait on.
  const open = sessionsOn(0).filter((session) => {
    const state = bookingState(session, reservations, pass);
    return state === 'open' || state === 'nopass' || state === 'full';
  });

  return (
    <>
      <TopBar title="바위틈 클라이밍" />
      <PassBlock pass={pass} />

      {mine.length > 0 && (
        <>
          <Divider variant="section" />
          <SectionHeader title="오늘 내 예약" />
          {mine.map(({ reservation, session }) => (
            <ListRow
              key={reservation.id}
              leading={<span className="m-time">{session.start}</span>}
              title={programs[session.program].name}
              description={`${timeRange(session)} · ${session.coach} 코치 · ${programs[session.program].wall}`}
              trailing={reservation.status === 'waiting' ? `대기 ${session.waiting + 1}번째` : undefined}
              href="#/bookings"
            />
          ))}
        </>
      )}

      <Divider variant="section" />
      <SectionHeader
        title="오늘 남은 수업"
        action={
          <TextButton color="neutral" onClick={() => go('#/classes')}>
            이번 주 보기
          </TextButton>
        }
      />
      {open.length > 0 ? (
        open.slice(0, 3).map((session) => <SessionRow key={session.id} session={session} onOpen={setOpenId} />)
      ) : (
        <Empty title="오늘 예약할 수 있는 수업이 끝났어요">내일 수업은 지금 예약할 수 있어요.</Empty>
      )}

      <Divider variant="section" />
      <SectionHeader title="공지" />
      <ListRow
        title={
          <span className="m-notice-title">
            {notice.title}
            {!noticeRead && (
              <span className="m-dot">
                <span className="m-sr-only">새 공지</span>
              </span>
            )}
          </span>
        }
        description={notice.date}
        onClick={() => {
          setNoticeOpen(true);
          readNotice();
        }}
      />

      <SessionSheet sessionId={openId} onClose={() => setOpenId(null)} />

      <BottomSheet.Root open={noticeOpen} onOpenChange={setNoticeOpen}>
        <BottomSheet.Content
          className="m-sheet"
          title={notice.title}
          description={notice.date}
          footer={<BottomSheet.Close render={<Button variant="outline" size="lg" />}>닫기</BottomSheet.Close>}
        >
          <div className="m-prose">
            {notice.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </BottomSheet.Content>
      </BottomSheet.Root>
    </>
  );
}
