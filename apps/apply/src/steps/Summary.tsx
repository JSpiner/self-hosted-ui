import { Card, Text } from '@jspiner/self-hosted-ui';
import type { ReactNode } from 'react';
import {
  classSlots,
  type Draft,
  dayText,
  experiences,
  LOCKER_FEE,
  PREPAY_MONTHS,
  parseDate,
  planOf,
  priceOf,
  type StepId,
  startOfDay,
  toolNames,
  won,
} from '../form';
import { Facts } from '../parts';

function Block({ title, step, children }: { title: string; step?: StepId; children: ReactNode }) {
  return (
    <section className="apply-block">
      <div className="apply-block-head">
        <Text as="h2" level="t6" weight="semibold" color="strong">
          {title}
        </Text>
        {step && (
          <a href={`#/${step}`} aria-label={`${title} 고치기`}>
            고치기
          </a>
        )}
      </div>
      <Card padding="md">{children}</Card>
    </section>
  );
}

const none = <span className="apply-none">적지 않았어요</span>;

/** Everything the applicant entered, grouped the way it was asked. With `editable`, each group links back to its step. */
export function Summary({ draft, editable = false }: { draft: Draft; editable?: boolean }) {
  const plan = planOf(draft.plan);
  const start = parseDate(draft.startDate);
  const experience = experiences.find((item) => item.value === draft.experience);
  // The slot's label is read from the value itself, so a result printed later still shows it.
  const slotDay = parseDate(draft.classSlot.slice(0, 10));
  const slot =
    classSlots(startOfDay(new Date())).find((item) => item.value === draft.classSlot)?.label ??
    (slotDay ? dayText(slotDay) : '');

  const agreed = [
    draft.agreeSafety && '안전 수칙',
    draft.agreeTerms && '이용 약관과 개인정보 수집',
    draft.agreeNews && '수업과 행사 소식 받기',
  ].filter(Boolean);

  const experienceFacts: [string, ReactNode][] = [['목공 경험', experience?.label]];
  if (draft.experience === 'first') experienceFacts.push(['입문 수업', slot]);
  if (draft.experience === 'hobby') experienceFacts.push(['만들어 본 것', draft.madeBefore]);
  if (draft.experience === 'pro') {
    experienceFacts.push(['보유 자격', draft.license.trim() || none], ['작업 소개', draft.intro]);
  }
  experienceFacts.push(['만들고 싶은 것', draft.wish.trim() || none]);

  return (
    <>
      <Block title="신청자" step={editable ? 1 : undefined}>
        <Facts
          items={[
            ['이름', draft.name],
            ['연락처', draft.phone],
            ['이메일', draft.email],
            ['생년월일', draft.birth],
            ['사는 동네', draft.area],
          ]}
        />
      </Block>
      <Block title="이용 계획" step={editable ? 2 : undefined}>
        <Facts
          items={[
            ['회원 종류', plan ? `${plan.name} (${plan.hours})` : ''],
            ['시작하는 날', start ? dayText(start) : ''],
            ['한 주에 쓸 시간', `${draft.hours}시간`],
            ['쓰려는 장비', toolNames(draft.tools).join(', ')],
            ['개인 사물함', draft.locker ? '써요' : '안 써요'],
          ]}
        />
      </Block>
      <Block title="경험" step={editable ? 3 : undefined}>
        <Facts items={experienceFacts} />
      </Block>
      <Block title="안전과 약관" step={editable ? 4 : undefined}>
        <Facts
          items={[
            ['동의한 것', agreed.join(', ')],
            ['비상 연락처', `${draft.emergencyName} ${draft.emergencyPhone}`],
          ]}
        />
      </Block>
    </>
  );
}

/** The monthly amount, line by line. A line that is zero is left out. */
export function PriceTable({ draft }: { draft: Draft }) {
  const plan = planOf(draft.plan);
  const price = priceOf(draft);
  return (
    <Card padding="md">
      <dl className="apply-price">
        <div>
          <dt>{plan ? `${plan.name} 회원비` : '회원비'}</dt>
          <dd>{won(price.membership)}</dd>
        </div>
        {draft.locker && (
          <div>
            <dt>개인 사물함</dt>
            <dd>{won(LOCKER_FEE)}</dd>
          </div>
        )}
        {draft.prepay && (
          <div>
            <dt>{PREPAY_MONTHS}개월 선납 할인</dt>
            <dd>−{won(price.discount)}</dd>
          </div>
        )}
        <div className="apply-price-total">
          <dt>한 달</dt>
          <dd>{won(price.monthly)}</dd>
        </div>
        {draft.prepay && (
          <div className="apply-price-note">
            <dt>첫 방문 때 결제 ({PREPAY_MONTHS}개월분)</dt>
            <dd>{won(price.firstPayment)}</dd>
          </div>
        )}
      </dl>
    </Card>
  );
}
