import { Button, ProgressBar, Table, Text } from '@jspiner/self-hosted-ui';
import type { ReactNode } from 'react';
import { describeItems, isLate, isOpen, kg, roastPlan, today, waitingLabel } from '../data';
import { BeanChip, Empty, Lines, PageHead, Panel, StatusBadge } from '../parts';
import { go } from '../route';
import { useStore } from '../store';

/** One number the morning is planned around. It is a link when there is a list behind it. */
function Figure({ label, value, note, href }: { label: string; value: ReactNode; note: string; href?: string }) {
  const body = (
    <>
      <Text level="st10" color="alternative">
        {label}
      </Text>
      <span className="admin-figure-value">{value}</span>
      <Text level="t7" color="assistive">
        {note}
      </Text>
    </>
  );
  return href ? (
    <a className="admin-figure" href={href}>
      {body}
    </a>
  ) : (
    <div className="admin-figure">{body}</div>
  );
}

export function Today() {
  const { orders, beans, settings } = useStore();

  const open = orders.filter(isOpen).sort((a, b) => a.day - b.day || a.time.localeCompare(b.time));
  const fresh = open.filter((order) => order.status === 'paid');
  const late = open.filter(isLate);
  const plan = roastPlan(orders, beans);
  const short = plan.filter((line) => line.short > 0);
  const low = beans.filter(
    (bean) =>
      bean.selling && bean.greenGrams < settings.lowStockKg * 1000 && !short.some((line) => line.bean.id === bean.id),
  );
  const green = plan.reduce((sum, line) => sum + line.green, 0);

  const date = `${today.month}월 ${today.day}일 ${today.weekday}`;

  if (open.length === 0) {
    return (
      <div className="admin-page">
        <PageHead title="오늘 보낼 주문이 없어요" description={date} />
        <Empty title="밀린 주문을 모두 보냈어요">새 주문이 들어오면 여기에 볶을 양과 함께 보여요.</Empty>
      </div>
    );
  }

  const notes = short.length + late.length + low.length;

  return (
    <div className="admin-page">
      <PageHead
        title={`오늘 보낼 주문 ${open.length}건`}
        description={`${date} · 택배 수거 ${settings.pickupTime}`}
        action={
          fresh.length > 0 && <Button onClick={() => go('#/orders?tab=paid')}>새 주문 {fresh.length}건 확인</Button>
        }
      />

      <div className="admin-figures">
        <Figure
          label="새 주문"
          value={
            <>
              {fresh.length}
              <small>건</small>
            </>
          }
          note={fresh[0] ? `가장 오래된 주문 ${waitingLabel(fresh[0])}` : '모두 확인했어요'}
          href="#/orders?tab=paid"
        />
        <Figure
          label="준비 중"
          value={
            <>
              {open.length - fresh.length}
              <small>건</small>
            </>
          }
          note="송장 입력 전"
          href="#/orders?tab=preparing"
        />
        <Figure
          label="오늘 넣을 생두"
          value={
            <>
              {kg(green).replace('kg', '')}
              <small>kg</small>
            </>
          }
          note={`원두 ${plan.length}종`}
        />
        <Figure
          label="모자란 생두"
          value={
            short.length > 0 ? (
              <span className="admin-negative">
                {kg(short.reduce((sum, line) => sum + line.short, 0)).replace('kg', '')}
                <small>kg</small>
              </span>
            ) : (
              <>
                0<small>kg</small>
              </>
            )
          }
          note={short.length > 0 ? short.map((line) => line.bean.name).join(', ') : '부족한 원두 없음'}
          href="#/beans"
        />
      </div>

      <div className="admin-split">
        <Panel title="보낼 주문" description="오래 기다린 순" flush>
          <Table interactive>
            <thead>
              <tr>
                <th>주문</th>
                <th>받는 분</th>
                <th className="admin-wide">상품</th>
                <th>결제한 날</th>
                <th>상태</th>
              </tr>
            </thead>
            <tbody>
              {open.map((order) => (
                <tr key={order.id} onClick={() => go(`#/orders/${order.id}`)}>
                  <td className="admin-id">{order.id}</td>
                  <th scope="row">
                    <a href={`#/orders/${order.id}`} onClick={(event) => event.stopPropagation()}>
                      {order.name}
                    </a>
                  </th>
                  <td className="admin-wide">{describeItems(order, beans)}</td>
                  <td>
                    {isLate(order) ? (
                      <Text level="t6" weight="medium" color="negative">
                        {waitingLabel(order)}
                      </Text>
                    ) : (
                      waitingLabel(order)
                    )}
                  </td>
                  <td>
                    <StatusBadge status={order.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Panel>

        <div className="admin-stack">
          {notes > 0 && (
            <Panel title="먼저 볼 것" flush>
              <ul className="admin-notes">
                {short.map((line) => (
                  <li key={line.bean.id}>
                    <a href="#/beans">
                      <span className="admin-note-mark" data-tone="negative" aria-hidden="true" />
                      <Lines
                        title={
                          <>
                            {line.bean.name} 생두가 <span className="admin-negative">{kg(line.short)} 모자라요</span>
                          </>
                        }
                        sub={`주문 ${line.orders}건을 못 보내요 · 남은 생두 ${kg(line.bean.greenGrams)}, 볶을 때 드는 생두 ${kg(line.green)}`}
                      />
                    </a>
                  </li>
                ))}
                {late.map((order) => (
                  <li key={order.id}>
                    <a href={`#/orders/${order.id}`}>
                      <span className="admin-note-mark" data-tone="cautionary" aria-hidden="true" />
                      <Lines
                        title={`${order.name} 님 주문이 결제하고 ${waitingLabel(order)}예요`}
                        sub={`주문 ${order.id} · ${describeItems(order, beans)}${order.memo ? ` · 메모: ${order.memo}` : ''}`}
                      />
                    </a>
                  </li>
                ))}
                {low.map((bean) => (
                  <li key={bean.id}>
                    <a href="#/beans">
                      <span className="admin-note-mark" aria-hidden="true" />
                      <Lines
                        title={`${bean.name} 생두가 ${kg(bean.greenGrams)} 남았어요`}
                        sub={`${settings.lowStockKg}kg 아래로 내려가면 알려 드려요`}
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </Panel>
          )}

          <Panel title="볶을 원두" description="막대는 남은 생두에서 쓰는 양" flush>
            <ul className="admin-roast">
              {plan.map((line) => (
                <li key={line.bean.id}>
                  <div className="admin-roast-body">
                    <div className="admin-roast-row">
                      <Lines
                        title={
                          <span className="admin-bean-cell">
                            <BeanChip bean={line.bean} />
                            {line.bean.name}
                          </span>
                        }
                        sub={`${line.bean.note} · 주문 ${line.orders}건`}
                      />
                      <span className="admin-roast-amount">
                        <Text level="t6" weight="medium" color="strong">
                          {kg(line.green)}
                        </Text>
                        <Text level="st10" color={line.short > 0 ? 'negative' : 'alternative'}>
                          {line.short > 0
                            ? `남은 생두 ${kg(line.bean.greenGrams)}, ${kg(line.short)} 부족`
                            : `남은 생두 ${kg(line.bean.greenGrams)}`}
                        </Text>
                      </span>
                    </div>
                    <ProgressBar
                      aria-label={`${line.bean.name} 남은 생두에서 쓰는 양`}
                      size="sm"
                      color={line.short > 0 ? 'negative' : 'brand'}
                      value={Math.min(line.green, line.bean.greenGrams)}
                      max={Math.max(line.bean.greenGrams, 1)}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>
    </div>
  );
}
