import { Badge, BottomSheet, Button, ListRow, Text, useToast } from '@jspiner/self-hosted-ui';
import { type ReactNode, useState } from 'react';
import {
  type BookingState,
  bookingState,
  dayLabel,
  isUnlimitedOn,
  minutesUntil,
  programs,
  refundMinutes,
  type Session,
  seatsLeft,
  sessionById,
  timeRange,
} from './data';
import { go } from './route';
import { useStore } from './store';

/* Icons: one style, a 1.5 stroke on a 24 grid. They take the size and colour of the text around them. */

const icon = (path: string) => (
  <svg
    width="1em"
    height="1em"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    aria-hidden="true"
  >
    <path d={path} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const BackIcon = () => icon('m15 5-7 7 7 7');
export const ChevronDownIcon = () => icon('m6 9 6 6 6-6');
export const HomeIcon = () => icon('M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1v-8.5Z');
export const CalendarIcon = () =>
  icon('M8 3v3m8-3v3M4 9h16M6 5h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z');
export const BookmarkIcon = () => icon('M7 4h10a1 1 0 0 1 1 1v15l-6-4-6 4V5a1 1 0 0 1 1-1Z');
export const MenuIcon = () => icon('M4 7h16M4 12h16M4 17h16');

/** Why a list is empty and what to do about it. Left-aligned like the rows it stands in for. */
export function Empty({ title, children, action }: { title: string; children?: ReactNode; action?: ReactNode }) {
  return (
    <div className="m-empty">
      <Text as="p" level="t5" weight="medium" color="strong">
        {title}
      </Text>
      {children && (
        <Text as="p" level="t6" color="alternative">
          {children}
        </Text>
      )}
      {action && <div className="m-empty-action">{action}</div>}
    </div>
  );
}

/** The end of a class row: seats left, or the one state that matters more than the seats. */
function SeatMark({ state, left }: { state: BookingState; left: number }) {
  if (state === 'booked')
    return (
      <Badge dot color="teal">
        예약함
      </Badge>
    );
  if (state === 'waiting')
    return (
      <Badge dot color="orange">
        대기 중
      </Badge>
    );
  if (state === 'ended') return '종료';
  if (state === 'closing') return '예약 마감';
  if (state === 'full') return '마감';
  // The last two seats are the only count worth a colour.
  return left <= 2 ? (
    <Text level="t6" color="cautionary">
      {left}자리
    </Text>
  ) : (
    `${left}자리`
  );
}

/** One class in a day's list. The whole row opens the class. */
export function SessionRow({ session, onOpen }: { session: Session; onOpen: (id: string) => void }) {
  const { reservations, pass } = useStore();
  const program = programs[session.program];
  const state = bookingState(session, reservations, pass);
  return (
    <ListRow
      leading={<span className="m-time">{session.start}</span>}
      title={program.name}
      description={`${session.coach} 코치 · ${program.level} · ${program.minutes}분`}
      trailing={<SeatMark state={state} left={seatsLeft(session, reservations)} />}
      onClick={() => onOpen(session.id)}
      disabled={state === 'ended'}
    />
  );
}

/**
 * A class and the one thing the member can do with it now. The line above the buttons says
 * what pressing costs, with the member's own numbers.
 */
export function SessionSheet({ sessionId, onClose }: { sessionId: string | null; onClose: () => void }) {
  const toast = useToast();
  const { reservations, pass, book, wait } = useStore();

  // Keeps the last class on screen while the sheet slides away.
  const [shownId, setShownId] = useState(sessionId);
  if (sessionId && sessionId !== shownId) setShownId(sessionId);
  const session = shownId ? sessionById(shownId) : undefined;

  if (!session) return null;

  const program = programs[session.program];
  const state = bookingState(session, reservations, pass);
  const left = seatsLeft(session, reservations);
  const usesCount = !isUnlimitedOn(pass, session.day);
  const late = minutesUntil(session) < refundMinutes;

  const note: Record<BookingState, string> = {
    ended: '끝난 수업이에요.',
    booked: '예약한 수업이에요. 취소는 내 예약에서 할 수 있어요.',
    waiting: `대기 ${session.waiting + 1}번째예요. 자리가 나면 알림을 보내요.`,
    closing: '시작까지 10분이 남지 않아서 예약할 수 없어요.',
    full: `자리가 모두 찼어요. 지금 대기하면 ${session.waiting + 1}번째예요. 자리가 나면 예약되고 그때 이용권 1회를 써요.`,
    nopass: '남은 이용권이 없어요. 이용권을 구매하면 예약할 수 있어요.',
    open: [
      usesCount
        ? `예약하면 이용권 1회를 써요. ${pass.left}회에서 ${pass.left - 1}회가 돼요.`
        : '자유 이용권으로 예약해요. 횟수권은 줄지 않아요.',
      usesCount && late ? '시작까지 2시간이 남지 않아서, 취소해도 이용권이 돌아오지 않아요.' : '',
    ]
      .filter(Boolean)
      .join(' '),
  };

  const action: Partial<Record<BookingState, { label: string; run: () => void }>> = {
    open: {
      label: '예약하기',
      run: () => {
        book(session.id);
        toast.show({
          title: `${program.name} 수업을 예약했어요`,
          description: usesCount ? `이용권이 ${pass.left - 1}회 남았어요` : undefined,
          type: 'success',
        });
      },
    },
    full: {
      label: '대기 신청',
      run: () => {
        wait(session.id);
        toast.show({ title: `대기 ${session.waiting + 1}번째로 신청했어요`, type: 'success' });
      },
    },
    nopass: { label: '이용권 구매', run: () => go('#/pass') },
    booked: { label: '내 예약 보기', run: () => go('#/bookings') },
    waiting: { label: '내 예약 보기', run: () => go('#/bookings') },
  };
  const main = action[state];
  // Going to another screen is the second action; only booking and waiting are the filled one.
  const secondary = state === 'booked' || state === 'waiting';

  return (
    <BottomSheet.Root open={sessionId !== null} onOpenChange={(open) => !open && onClose()}>
      <BottomSheet.Content
        className="m-sheet"
        title={program.name}
        description={`${dayLabel(session.day)} ${timeRange(session)}`}
        footer={
          <>
            {(!main || !secondary) && (
              <BottomSheet.Close render={<Button variant="outline" size="lg" />}>닫기</BottomSheet.Close>
            )}
            {main && (
              <Button
                size="lg"
                variant={secondary ? 'outline' : 'fill'}
                onClick={() => {
                  main.run();
                  onClose();
                }}
              >
                {main.label}
              </Button>
            )}
          </>
        }
      >
        <dl className="m-facts">
          <dt>코치</dt>
          <dd>{session.coach}</dd>
          <dt>난이도</dt>
          <dd>{program.level}</dd>
          <dt>장소</dt>
          <dd>{program.wall}</dd>
          <dt>자리</dt>
          <dd>
            {left > 0 ? `${left}자리 남음` : '마감'} · 정원 {session.capacity}명
          </dd>
        </dl>
        <p className="m-sheet-about">{program.about}</p>
        <p className="m-sheet-note">{note[state]}</p>
      </BottomSheet.Content>
    </BottomSheet.Root>
  );
}
