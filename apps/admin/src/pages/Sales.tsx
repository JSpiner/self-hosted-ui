import { Button, SegmentedControl, Table, Text, Tooltip, useToast } from '@jspiner/self-hosted-ui';
import { useState } from 'react';
import { kg, salesByBean, salesByDay, today, won } from '../data';
import { BeanChip, Figure, PageHead, Panel } from '../parts';
import { useStore } from '../store';

const ranges = [
  { value: '7', label: '최근 7일' },
  { value: '18', label: '이번 달' },
] as const;

type Range = (typeof ranges)[number]['value'];

const compact = (value: number) => (value >= 10000 ? `${Math.round(value / 10000)}만` : value.toLocaleString('ko-KR'));

export function Sales() {
  const toast = useToast();
  const { orders, beans, settings } = useStore();
  const [range, setRange] = useState<Range>('18');

  const all = salesByDay(orders, beans, settings);
  const days = all.slice(-Number(range));
  const before = all.slice(-Number(range) * 2, -Number(range));

  const paid = days.reduce((sum, day) => sum + day.paid, 0);
  const count = days.reduce((sum, day) => sum + day.orders, 0);
  const cancelled = days.reduce((sum, day) => sum + day.cancelled, 0);
  const paidBefore = before.reduce((sum, day) => sum + day.paid, 0);
  const change =
    before.length === days.length && paidBefore > 0 ? Math.round(((paid - paidBefore) / paidBefore) * 100) : null;

  const top = Math.max(...days.map((day) => day.paid), 1);
  // Round the axis up to a whole step, so the top line has a readable label.
  const step = top > 400000 ? 200000 : top > 200000 ? 100000 : 50000;
  const ceiling = Math.ceil(top / step) * step;
  const ticks = Array.from({ length: ceiling / step + 1 }, (_, index) => index * step).reverse();

  const byBean = salesByBean(orders, beans);
  const beanTotal = byBean.reduce((sum, line) => sum + line.paid, 0);

  const download = () => {
    const rows = [
      ['날짜', '주문', '결제', '취소'],
      ...days.map((d) => [`${today.month}.${d.day}`, d.orders, d.paid, d.cancelled]),
    ];
    const file = new Blob([`\uFEFF${rows.map((row) => row.join(',')).join('\n')}`], { type: 'text/csv' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(file);
    link.download = `sales-${today.month}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
    toast.show({ title: `${days.length}일 치를 CSV로 내려받았어요` });
  };

  return (
    <div className="admin-page">
      <PageHead
        title="매출"
        description={`${today.month}월 ${days[0]?.day}일 – ${today.day}일`}
        action={
          <>
            <SegmentedControl aria-label="기간" size="sm" items={ranges} value={range} onValueChange={setRange} />
            <Button variant="outline" onClick={download}>
              CSV 내려받기
            </Button>
          </>
        }
      />

      <div className="admin-figures">
        <Figure
          label="결제"
          value={won(paid)}
          note={
            change === null
              ? '앞 기간과 비교할 수 없어요'
              : `앞 ${days.length}일보다 ${Math.abs(change)}% ${change >= 0 ? '많아요' : '적어요'}`
          }
        />
        <Figure
          label="주문"
          value={
            <>
              {count}
              <small>건</small>
            </>
          }
          note={`하루 평균 ${(count / days.length).toFixed(1)}건`}
        />
        <Figure
          label="주문 하나 평균"
          value={won(count > 0 ? Math.round(paid / count / 100) * 100 : 0)}
          note="취소한 주문 제외"
        />
        <Figure label="취소·환불" value={won(cancelled)} note={cancelled > 0 ? '결제 금액에 넣지 않았어요' : '없음'} />
      </div>

      <Panel title="날짜별 결제">
        <div className="admin-chart" role="img" aria-label={`날짜별 결제 금액. 가장 많은 날은 ${won(top)}`}>
          <div className="admin-chart-axis" aria-hidden="true">
            {ticks.map((tick) => (
              <span key={tick}>{tick === 0 ? '0' : compact(tick)}</span>
            ))}
          </div>
          <div className="admin-chart-plot">
            {ticks.map((tick) => (
              <span key={tick} className="admin-chart-line" style={{ bottom: `${(tick / ceiling) * 100}%` }} />
            ))}
            <div className="admin-chart-bars">
              {days.map((day) => (
                <Tooltip
                  key={day.day}
                  delay={0}
                  content={`${today.month}.${day.day} · ${won(day.paid)} · ${day.orders}건`}
                >
                  <button
                    type="button"
                    className="admin-chart-col"
                    aria-label={`${today.month}월 ${day.day}일 ${won(day.paid)}, ${day.orders}건`}
                  >
                    <span className="admin-chart-bar" style={{ height: `${(day.paid / ceiling) * 100}%` }} />
                  </button>
                </Tooltip>
              ))}
            </div>
          </div>
          <div className="admin-chart-days" aria-hidden="true">
            {days.map((day, index) => (
              <span key={day.day}>
                {days.length <= 7 || index % 3 === 0 || index === days.length - 1 ? day.day : ''}
              </span>
            ))}
          </div>
        </div>
      </Panel>

      <div className="admin-split">
        <Panel title="원두별 판매" description={`${today.month}.12부터의 주문 기준`} flush>
          <Table>
            <thead>
              <tr>
                <th>원두</th>
                <th data-align="end">볶은 양</th>
                <th data-align="end">판매 금액</th>
                <th data-align="end">비중</th>
              </tr>
            </thead>
            <tbody>
              {byBean.map((line) => (
                <tr key={line.bean.id}>
                  <th scope="row">
                    <span className="admin-bean-cell">
                      <BeanChip bean={line.bean} />
                      {line.bean.name}
                    </span>
                  </th>
                  <td data-align="end">{kg(line.grams)}</td>
                  <td data-align="end">{won(line.paid)}</td>
                  <td data-align="end">{Math.round((line.paid / beanTotal) * 100)}%</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Panel>

        <Panel title="날짜별 표" flush>
          <div className="admin-scroll">
            <Table density="compact">
              <thead>
                <tr>
                  <th>날짜</th>
                  <th data-align="end">주문</th>
                  <th data-align="end">결제</th>
                  <th data-align="end">취소</th>
                </tr>
              </thead>
              <tbody>
                {[...days].reverse().map((day) => (
                  <tr key={day.day}>
                    <th scope="row">
                      {today.month}.{day.day}
                    </th>
                    <td data-align="end">{day.orders}건</td>
                    <td data-align="end">{won(day.paid)}</td>
                    <td data-align="end">
                      {day.cancelled > 0 ? (
                        won(day.cancelled)
                      ) : (
                        <Text level="t6" color="assistive">
                          –
                        </Text>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </Panel>
      </div>
    </div>
  );
}
