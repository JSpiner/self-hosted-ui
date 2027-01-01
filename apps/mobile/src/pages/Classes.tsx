import { Button, SectionHeader, TopBar } from '@jspiner/self-hosted-ui';
import { useState } from 'react';
import { bookingState, closedDays, dateOf, dayLabel, sessionsOn, upcomingOf, week } from '../data';
import { Empty, SessionRow, SessionSheet } from '../parts';
import { replace } from '../route';
import { useStore } from '../store';

export function Classes({ day: dayParam }: { day?: string }) {
  const { reservations, pass } = useStore();
  const [openId, setOpenId] = useState<string | null>(null);

  const day = week.find((candidate) => String(candidate) === dayParam) ?? 0;
  const list = sessionsOn(day);
  const bookable = list.filter((session) => {
    const state = bookingState(session, reservations, pass);
    return state === 'open' || state === 'nopass';
  }).length;
  const bookedDays = new Set(upcomingOf(reservations).map(({ session }) => session.day));
  const nextDay = week.find((candidate) => candidate > day && sessionsOn(candidate).length > 0);

  return (
    <>
      <TopBar title="수업" />

      {/* The day is in the address, so the back button and a reload keep it. */}
      <nav className="m-days" aria-label="날짜">
        {week.map((candidate) => {
          const { date, weekday } = dateOf(candidate);
          return (
            <a
              key={candidate}
              className="m-day"
              href={`#/classes?day=${candidate}`}
              aria-current={candidate === day ? 'date' : undefined}
              aria-label={dayLabel(candidate) + (bookedDays.has(candidate) ? ', 예약 있음' : '')}
              onClick={(event) => {
                event.preventDefault();
                replace(`#/classes?day=${candidate}`);
              }}
            >
              <span className="m-day-week">{candidate === 0 ? '오늘' : weekday}</span>
              <span className="m-day-date">{date}</span>
              {/* The brand dot marks a day the member is already booked on. */}
              <span className="m-day-mark">{bookedDays.has(candidate) && <span className="m-dot" />}</span>
            </a>
          );
        })}
      </nav>

      <SectionHeader
        title={dayLabel(day)}
        description={list.length > 0 ? `수업 ${list.length}개 중 ${bookable}개를 예약할 수 있어요` : undefined}
      />
      {list.length > 0 ? (
        list.map((session) => <SessionRow key={session.id} session={session} onOpen={setOpenId} />)
      ) : (
        <Empty
          title="수업이 없는 날이에요"
          action={
            nextDay !== undefined && (
              <Button variant="outline" size="lg" onClick={() => replace(`#/classes?day=${nextDay}`)}>
                {dayLabel(nextDay)} 수업 보기
              </Button>
            )
          }
        >
          {closedDays[day]}
        </Empty>
      )}

      <SessionSheet sessionId={openId} onClose={() => setOpenId(null)} />
    </>
  );
}
