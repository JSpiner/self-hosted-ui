import { Button, ConfirmDialog, ListRow, Tabs, TextButton, TopBar, useToast } from '@jspiner/self-hosted-ui';
import { useState } from 'react';
import {
  dayLabel,
  pastOf,
  pastStatusLabel,
  programs,
  type Reservation,
  refundsOnCancel,
  type Session,
  timeRange,
  upcomingOf,
} from '../data';
import { Empty } from '../parts';
import { go, replace } from '../route';
import { useStore } from '../store';

interface Item {
  reservation: Reservation;
  session: Session;
}

/** What cancelling does to the pass, said before and after in the same words. */
const consequence = ({ reservation, session }: Item) => {
  if (reservation.status === 'waiting') return '대기 순서가 사라져요. 이용권은 쓰지 않았어요.';
  if (!reservation.usedCount) return '자유 이용권으로 예약해서 돌아올 횟수는 없어요.';
  return refundsOnCancel(reservation, session)
    ? '취소하면 이용권 1회가 돌아와요.'
    : '수업 시작까지 2시간이 남지 않아서, 취소해도 이용권 1회가 돌아오지 않아요.';
};

export function Bookings({ tab }: { tab?: string }) {
  const toast = useToast();
  const { reservations, pass, cancel } = useStore();
  // The item stays after the dialog closes, so its words do not vanish while it fades out.
  const [cancelling, setCancelling] = useState<Item | null>(null);
  const [confirming, setConfirming] = useState(false);
  const askCancel = (item: Item) => {
    setCancelling(item);
    setConfirming(true);
  };

  const upcoming = upcomingOf(reservations);
  const past = pastOf(reservations);
  const current = tab === 'past' ? 'past' : 'upcoming';

  const confirmCancel = () => {
    if (!cancelling) return;
    const { reservation, session } = cancelling;
    const refunded = refundsOnCancel(reservation, session);
    cancel(reservation.id);
    toast.show({
      title: reservation.status === 'waiting' ? '대기를 취소했어요' : '예약을 취소했어요',
      description: refunded ? `이용권 1회가 돌아와서 ${pass.left + 1}회 남았어요` : undefined,
    });
  };

  return (
    <>
      <TopBar title="내 예약" />
      <Tabs.Root value={current} onValueChange={(value) => replace(`#/bookings?tab=${value}`)}>
        <Tabs.List fullWidth className="m-tabs">
          <Tabs.Tab value="upcoming">예정{upcoming.length > 0 ? ` ${upcoming.length}` : ''}</Tabs.Tab>
          <Tabs.Tab value="past">지난 수업</Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="upcoming" className="m-panel">
          {upcoming.length > 0 ? (
            upcoming.map((item) => (
              <ListRow
                key={item.reservation.id}
                title={programs[item.session.program].name}
                description={
                  <>
                    {dayLabel(item.session.day)} {timeRange(item.session)} · {item.session.coach} 코치
                    {item.reservation.status === 'waiting' && ` · 대기 ${item.session.waiting + 1}번째`}
                  </>
                }
                trailing={
                  <TextButton color="neutral" size="lg" onClick={() => askCancel(item)}>
                    {item.reservation.status === 'waiting' ? '대기 취소' : '예약 취소'}
                  </TextButton>
                }
              />
            ))
          ) : (
            <Empty
              title="예정된 수업이 없어요"
              action={
                <Button size="lg" onClick={() => go('#/classes')}>
                  수업 예약
                </Button>
              }
            >
              이번 주 수업에서 자리를 확인하고 예약해 보세요.
            </Empty>
          )}
        </Tabs.Panel>

        <Tabs.Panel value="past" className="m-panel">
          {past.length > 0 ? (
            past.map(({ reservation, session }) => (
              <ListRow
                key={reservation.id}
                title={programs[session.program].name}
                description={`${dayLabel(session.day)} ${session.start} · ${session.coach} 코치`}
                trailing={
                  reservation.status === 'booked' || reservation.status === 'waiting'
                    ? undefined
                    : pastStatusLabel[reservation.status]
                }
              />
            ))
          ) : (
            <Empty title="아직 들은 수업이 없어요">수업이 끝나면 여기에 출석 기록이 남아요.</Empty>
          )}
        </Tabs.Panel>
      </Tabs.Root>

      <ConfirmDialog
        open={confirming}
        onOpenChange={setConfirming}
        title={
          cancelling
            ? `${programs[cancelling.session.program].name} ${cancelling.reservation.status === 'waiting' ? '대기를' : '예약을'} 취소할까요?`
            : ''
        }
        description={cancelling ? consequence(cancelling) : undefined}
        confirmLabel={cancelling?.reservation.status === 'waiting' ? '대기 취소' : '예약 취소'}
        cancelLabel="닫기"
        tone="danger"
        onConfirm={confirmCancel}
      />
    </>
  );
}
