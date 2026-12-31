import { Button, Table, Text } from '@jspiner/self-hosted-ui';
import { describeItems, isLate, isOpen, kg, roastPlan, today, waitingLabel } from '../data';
import { Empty, PageHead, Section, StatusText } from '../parts';
import { go } from '../route';
import { useStore } from '../store';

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

  const date = `${today.month}월 ${today.day}일 ${today.weekday}`;

  if (open.length === 0) {
    return (
      <div className="admin-page">
        <PageHead title="오늘 보낼 주문이 없어요" description={date} />
        <Empty title="밀린 주문을 모두 보냈어요">새 주문이 들어오면 여기에 볶을 양과 함께 보여요.</Empty>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <PageHead
        title={`오늘 보낼 주문 ${open.length}건`}
        description={`${date} · 택배 기사님이 ${settings.pickupTime}에 와요`}
        action={
          fresh.length > 0 && <Button onClick={() => go('#/orders?tab=paid')}>새 주문 {fresh.length}건 확인</Button>
        }
      />

      <div className="admin-split">
        <div className="admin-stack">
          {(short.length > 0 || late.length > 0 || low.length > 0) && (
            <Section title="먼저 볼 것">
              <ul className="admin-notes">
                {short.map((line) => (
                  <li key={line.bean.id}>
                    <a href="#/beans">
                      <Text level="t6" color="normal">
                        {line.bean.name} 생두가{' '}
                        <Text level="t6" color="negative">
                          {kg(line.short)} 모자라요
                        </Text>
                      </Text>
                      <Text level="st10" color="alternative">
                        주문 {line.orders}건을 못 보내요. 남은 생두 {kg(line.bean.greenGrams)}, 볶을 때 드는 생두{' '}
                        {kg(line.green)}
                      </Text>
                    </a>
                  </li>
                ))}
                {late.map((order) => (
                  <li key={order.id}>
                    <a href={`#/orders/${order.id}`}>
                      <Text level="t6" color="normal">
                        {order.name} 님 주문이 결제하고 {waitingLabel(order)}예요
                      </Text>
                      <Text level="st10" color="alternative">
                        주문 {order.id} · {describeItems(order, beans)}
                        {order.memo && ` · 메모: ${order.memo}`}
                      </Text>
                    </a>
                  </li>
                ))}
                {low.map((bean) => (
                  <li key={bean.id}>
                    <a href="#/beans">
                      <Text level="t6" color="normal">
                        {bean.name} 생두가 {kg(bean.greenGrams)} 남았어요
                      </Text>
                      <Text level="st10" color="alternative">
                        {settings.lowStockKg}kg 아래로 내려가면 알려 드려요
                      </Text>
                    </a>
                  </li>
                ))}
              </ul>
            </Section>
          )}

          <Section title="보낼 주문" description="오래 기다린 주문부터예요.">
            <Table>
              <thead>
                <tr>
                  <th>주문 번호</th>
                  <th>받는 분</th>
                  <th className="admin-wide">상품</th>
                  <th>결제한 날</th>
                  <th>상태</th>
                </tr>
              </thead>
              <tbody>
                {open.map((order) => (
                  <tr key={order.id} className="admin-row" onClick={() => go(`#/orders/${order.id}`)}>
                    <th scope="row">
                      <a href={`#/orders/${order.id}`} onClick={(event) => event.stopPropagation()}>
                        {order.id}
                      </a>
                    </th>
                    <td>{order.name}</td>
                    <td className="admin-wide">{describeItems(order, beans)}</td>
                    <td>
                      {isLate(order) ? (
                        <Text level="t6" color="negative">
                          {waitingLabel(order)}
                        </Text>
                      ) : (
                        waitingLabel(order)
                      )}
                    </td>
                    <td>
                      <StatusText status={order.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Section>
        </div>
        <Section
          title="볶을 원두"
          description="보낼 주문을 모두 더한 양이에요. 볶으면 15%쯤 가벼워지는 만큼 더 넣어요."
        >
          <Table>
            <thead>
              <tr>
                <th>원두</th>
                <th data-align="end">주문</th>
                <th data-align="end">넣을 생두</th>
                <th data-align="end">남은 생두</th>
              </tr>
            </thead>
            <tbody>
              {plan.map((line) => (
                <tr key={line.bean.id}>
                  <th scope="row">{line.bean.name}</th>
                  <td data-align="end">{line.orders}건</td>
                  <td data-align="end">
                    <Text level="t6" weight="semibold" color="strong">
                      {kg(line.green)}
                    </Text>
                  </td>
                  <td data-align="end">
                    {line.short > 0 ? (
                      <Text level="t6" color="negative">
                        {kg(line.bean.greenGrams)}, {kg(line.short)} 부족
                      </Text>
                    ) : (
                      kg(line.bean.greenGrams)
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Section>
      </div>
    </div>
  );
}
