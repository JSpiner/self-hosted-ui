import { Button, Text } from '@jspiner/self-hosted-ui';
import {
  classSlots,
  courseTools,
  dayText,
  PREPAY_MONTHS,
  parseDate,
  priceOf,
  type Result,
  reviewBy,
  timeText,
  won,
} from '../form';
import { Facts, StepHead, useControlSize } from '../parts';
import { PriceTable, Summary } from './Summary';

export function Done({ result, onNew }: { result: Result; onNew: () => void }) {
  const size = useControlSize();
  const { draft } = result;
  const submitted = new Date(result.submittedAt);
  const start = parseDate(draft.startDate);
  const price = priceOf(draft);
  const course = courseTools(draft.tools);
  const slot = classSlots(submitted).find((item) => item.value === draft.classSlot);

  // What happens next, each with the day it happens.
  const schedule: [when: string, what: string][] = [
    [`${dayText(reviewBy(submitted))}까지`, `심사 결과를 ${draft.phone} 번호로 문자 보내요.`],
  ];
  if (draft.experience === 'first' && slot) {
    schedule.push([slot.label, '입문 수업이 있어요. 편한 옷과 앞이 막힌 신발로 와 주세요.']);
  }
  if (course.length > 0) {
    schedule.push(['심사 뒤', `${course.join(', ')} 안전 교육 날짜를 문자로 정해요. 교육은 2시간이에요.`]);
  }
  if (start) {
    schedule.push([
      dayText(start),
      `첫 방문 날이에요. 회원 카드를 받고 ${draft.prepay ? `${PREPAY_MONTHS}개월분 ` : ''}${won(price.firstPayment)}을 결제해요.`,
    ]);
  }

  return (
    <div className="apply-form">
      <StepHead title="신청서를 받았어요" />

      <Facts
        items={[
          ['신청 번호', <strong key="number">{result.number}</strong>],
          ['받은 때', `${dayText(submitted)} ${timeText(submitted)}`],
        ]}
      />

      <section className="apply-block">
        <Text as="h2" level="t6" weight="semibold" color="strong">
          앞으로의 일정
        </Text>
        <ol className="apply-schedule">
          {schedule.map(([when, what]) => (
            <li key={when}>
              <span className="apply-schedule-when">{when}</span>
              <span>{what}</span>
            </li>
          ))}
        </ol>
        <Text as="p" level="st10" color="alternative">
          일정을 바꾸려면 신청 번호와 함께 02-555-0142로 전화해 주세요. 화–일 10시–22시에 받아요.
        </Text>
      </section>

      <Summary draft={draft} />

      <section className="apply-block">
        <Text as="h2" level="t6" weight="semibold" color="strong">
          매달 내는 금액
        </Text>
        <PriceTable draft={draft} />
      </section>

      <div className="apply-actions apply-no-print">
        <Button variant="outline" size={size} onClick={onNew}>
          새 신청서 쓰기
        </Button>
        <Button size={size} onClick={() => window.print()}>
          인쇄
        </Button>
      </div>
    </div>
  );
}
