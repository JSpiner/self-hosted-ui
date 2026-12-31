import {
  AnimatedNumber,
  Badge,
  Button,
  ProgressBar,
  SectionHeader,
  Table,
  Text,
  TextButton,
} from '@jspiner/self-hosted-ui';
import { useState } from 'react';
import { initialOrders, orderStatusColor, orderStatusLabel, weeklySales, won } from '../data';

const peak = Math.max(...weeklySales.map((item) => item.value));

export function Dashboard() {
  const [sales, setSales] = useState(10_770_000);

  const stats = [
    { label: '이번 주 매출', value: sales, suffix: '원', change: '+12.4%', tone: 'green' as const },
    { label: '주문', value: 284, suffix: '건', change: '+8.1%', tone: 'green' as const },
    { label: '새 구성원', value: 37, suffix: '명', change: '-2.3%', tone: 'red' as const },
  ];

  return (
    <>
      <div className="admin-stats">
        {stats.map((stat) => (
          <section key={stat.label} className="admin-card">
            <Text as="h2" level="t6" color="alternative">
              {stat.label}
            </Text>
            <Text as="p" level="t2" weight="bold" color="strong">
              <AnimatedNumber value={stat.value} />
              {stat.suffix}
            </Text>
            <Badge color={stat.tone} size="sm">
              지난주보다 {stat.change}
            </Badge>
          </section>
        ))}
      </div>

      <section className="admin-card">
        <SectionHeader
          className="admin-section"
          title="요일별 매출"
          description="이번 주"
          action={
            <Button size="sm" variant="weak" onClick={() => setSales((value) => value + 128_000)}>
              주문 들어온 척하기
            </Button>
          }
        />
        <div className="admin-bars">
          {weeklySales.map((item) => (
            <div key={item.day} className="admin-bar-row">
              <Text level="t6" color="alternative">
                {item.day}
              </Text>
              <ProgressBar aria-label={`${item.day}요일 매출`} value={(item.value / peak) * 100} />
              <Text level="t6" color="neutral" className="admin-number">
                {won(item.value)}
              </Text>
            </div>
          ))}
        </div>
      </section>

      <section className="admin-card">
        <SectionHeader
          className="admin-section"
          title="최근 주문"
          action={
            <TextButton size="sm" onClick={() => window.location.assign('#/orders')}>
              전체 보기
            </TextButton>
          }
        />
        <Table>
          <thead>
            <tr>
              <th>주문 번호</th>
              <th>고객</th>
              <th>상품</th>
              <th data-align="end">금액</th>
              <th>상태</th>
            </tr>
          </thead>
          <tbody>
            {initialOrders.slice(0, 5).map((order) => (
              <tr key={order.id}>
                <th scope="row">{order.id}</th>
                <td>{order.customer}</td>
                <td>{order.product}</td>
                <td data-align="end">{won(order.amount)}</td>
                <td>
                  <Badge color={orderStatusColor[order.status]}>{orderStatusLabel[order.status]}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </section>
    </>
  );
}
