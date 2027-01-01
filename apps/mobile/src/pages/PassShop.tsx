import {
  AnimatedNumber,
  BottomCTA,
  Button,
  Checkbox,
  Divider,
  IconButton,
  ListRow,
  Radio,
  RadioGroup,
  SectionHeader,
  Text,
  TopBar,
} from '@jspiner/self-hosted-ui';
import { type ReactNode, useState } from 'react';
import {
  dateLabel,
  isUnlimitedOn,
  lockerPrice,
  type PlanId,
  passAfter,
  planById,
  plans,
  shoesNote,
  shoesPrice,
  totalOf,
  won,
} from '../data';
import { BackIcon, Empty } from '../parts';
import { go } from '../route';
import { useStore } from '../store';

/** The inside of a choice row: what it is, the detail under it, and its price at the end. */
function Option({ title, note, price }: { title: string; note: string; price: number }) {
  return (
    <span className="m-option-row">
      <span className="m-option-text">
        <span className="m-option-title">{title}</span>
        <span className="m-option-note">{note}</span>
      </span>
      <span className="m-option-price">{won(price)}</span>
    </span>
  );
}

const Line = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="m-summary-line">
    <dt>{label}</dt>
    <dd>{children}</dd>
  </div>
);

export function PassShop() {
  const { pass, buy } = useStore();
  const [planId, setPlanId] = useState<PlanId>('ten');
  const [shoes, setShoes] = useState(false);
  const [locker, setLocker] = useState(false);
  const [paying, setPaying] = useState(false);

  const plan = planById(planId);
  const purchase = { planId, shoes, locker };
  const total = totalOf(purchase);
  const after = passAfter(pass, purchase);

  const pay = () => {
    setPaying(true);
    // Stands in for the payment request to your server.
    window.setTimeout(() => {
      buy(purchase);
      go('#/pass/done');
    }, 700);
  };

  return (
    <>
      <TopBar
        title="이용권 구매"
        leading={
          <IconButton aria-label="뒤로" size="lg" onClick={() => window.history.back()}>
            <BackIcon />
          </IconButton>
        }
      />

      <SectionHeader title="이용권" />
      <RadioGroup
        className="m-options"
        size="lg"
        aria-label="이용권"
        value={planId}
        onValueChange={(value) => setPlanId(planById(value).id)}
      >
        {plans.map((item) => (
          <Radio key={item.id} value={item.id} className="m-option">
            <Option title={item.name} note={item.note} price={item.price} />
          </Radio>
        ))}
      </RadioGroup>

      <Divider variant="section" />
      <SectionHeader title="함께 신청" />
      <Checkbox size="lg" className="m-option" checked={shoes} onChange={(event) => setShoes(event.target.checked)}>
        <Option title="암벽화 대여" note={shoesNote(plan)} price={shoesPrice(plan)} />
      </Checkbox>
      <Checkbox size="lg" className="m-option" checked={locker} onChange={(event) => setLocker(event.target.checked)}>
        <Option title="개인 사물함" note="30일 동안 · 탈의실 안" price={lockerPrice} />
      </Checkbox>

      <Divider variant="section" />
      <section className="m-summary" aria-label="결제 금액">
        <dl>
          <Line label={plan.name}>{won(plan.price)}</Line>
          {shoes && <Line label="암벽화 대여">{won(shoesPrice(plan))}</Line>}
          {locker && <Line label="개인 사물함">{won(lockerPrice)}</Line>}
          <div className="m-summary-line m-summary-total">
            <dt>결제 금액</dt>
            <dd>
              <AnimatedNumber value={total} />원
            </dd>
          </div>
        </dl>
        {/* What the member will have after paying, in the words the home screen uses. */}
        <Text as="p" level="t6" color="alternative">
          {plan.counts === null
            ? `결제하면 ${dateLabel(after.unlimitedUntil ?? 0)}까지 횟수 제한 없이 이용해요.`
            : `결제하면 이용권이 ${pass.left}회에서 ${after.left}회가 돼요. ${dateLabel(after.countsUntil)}까지 쓸 수 있어요.`}
        </Text>
      </section>

      <BottomCTA className="m-cta">
        <Button size="xl" loading={paying} onClick={pay}>
          {won(total)} 결제
        </Button>
      </BottomCTA>
    </>
  );
}

/** The result of a payment: what was bought, and what the member has now. */
export function PassDone() {
  const { pass, receipt } = useStore();

  if (!receipt) {
    return (
      <>
        <TopBar title="결제 완료" />
        <Empty
          title="결제한 내역이 없어요"
          action={
            <Button size="lg" onClick={() => go('#/pass')}>
              이용권 구매
            </Button>
          }
        >
          이용권을 구매하면 여기에 결과가 나와요.
        </Empty>
      </>
    );
  }

  const plan = planById(receipt.planId);
  const unlimited = plan.counts === null;

  return (
    <>
      <TopBar title="결제 완료" />
      <div className="m-result">
        <Text as="h2" level="t3" weight="semibold" color="strong">
          {plan.name}을 구매했어요
        </Text>
        <Text as="p" level="t5" color="alternative">
          {unlimited && isUnlimitedOn(pass, 0)
            ? `${dateLabel(pass.unlimitedUntil ?? 0)}까지 횟수 제한 없이 이용해요.`
            : `이용권이 ${pass.left}회 남았어요.`}
        </Text>
      </div>
      <ListRow title="결제 금액" trailing={won(receipt.total)} />
      <ListRow title="이용권" trailing={plan.name} />
      {receipt.shoes && <ListRow title="암벽화 대여" trailing={shoesNote(plan)} />}
      {receipt.locker && <ListRow title="개인 사물함" trailing="30일 동안" />}
      <ListRow title="사용 기한" trailing={dateLabel(unlimited ? (pass.unlimitedUntil ?? 0) : pass.countsUntil)} />

      <BottomCTA className="m-cta">
        <Button size="xl" variant="outline" onClick={() => go('#/home')}>
          홈으로
        </Button>
        <Button size="xl" onClick={() => go('#/classes')}>
          수업 예약
        </Button>
      </BottomCTA>
    </>
  );
}
