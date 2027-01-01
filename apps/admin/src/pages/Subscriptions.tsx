import { Badge, Card, ConfirmDialog, IconButton, Menu, Table, Tabs, Text, useToast } from '@jspiner/self-hosted-ui';
import { useState } from 'react';
import { dayLabel, describeLines, priceOfLines, type Subscription, won } from '../data';
import { DotsIcon, Empty, Figure, PageHead } from '../parts';
import { useStore } from '../store';

type Filter = 'active' | 'paused';

export function Subscriptions() {
  const toast = useToast();
  const { subscriptions, beans, customers, setPaused, skipNext, setWeeks } = useStore();
  const [filter, setFilter] = useState<Filter>('active');
  const [pausing, setPausing] = useState<Subscription | null>(null);

  const active = subscriptions.filter((subscription) => !subscription.paused);
  const paused = subscriptions.filter((subscription) => subscription.paused);
  const thisWeek = active.filter((subscription) => subscription.nextInDays <= 7);
  const rows = (filter === 'active' ? active : paused).sort((a, b) => a.nextInDays - b.nextInDays);

  // What one month brings in: a box every two weeks is charged about twice a month.
  const monthly = active.reduce(
    (sum, subscription) => sum + priceOfLines(subscription.items, beans) * (subscription.weeks === 2 ? 2 : 1),
    0,
  );

  // A bean that is no longer sold cannot go into the next box, so say so before the day comes.
  const blocked = (subscription: Subscription) =>
    subscription.items
      .map((line) => beans.find((bean) => bean.id === line.beanId))
      .find((bean) => bean && !bean.selling);

  return (
    <div className="admin-page">
      <PageHead title="정기배송" description="배송일 아침에 결제하고 주문으로 넘겨요" />

      <div className="admin-figures" data-columns="3">
        <Figure
          label="보내는 중"
          value={
            <>
              {active.length}
              <small>명</small>
            </>
          }
          note={paused.length > 0 ? `${paused.length}명은 쉬는 중` : '쉬는 고객 없음'}
        />
        <Figure
          label="7일 안에 보낼 상자"
          value={
            <>
              {thisWeek.length}
              <small>개</small>
            </>
          }
          note={thisWeek[0] ? `가장 가까운 날 ${dayLabel(Math.min(...thisWeek.map((s) => s.nextInDays)))}` : '없음'}
        />
        <Figure label="한 달 예상 결제" value={won(monthly)} note="2주 주기는 두 번으로 계산" />
      </div>

      <div className="admin-toolbar">
        <Tabs.Root value={filter} onValueChange={(value) => setFilter(value as Filter)}>
          <Tabs.List variant="chip" aria-label="정기배송 상태">
            <Tabs.Tab value="active">
              보내는 중 <span className="admin-tab-count">{active.length}</span>
            </Tabs.Tab>
            <Tabs.Tab value="paused">
              쉬는 중 <span className="admin-tab-count">{paused.length}</span>
            </Tabs.Tab>
          </Tabs.List>
        </Tabs.Root>
      </div>

      <Card padding="none">
        {rows.length === 0 ? (
          <Empty title={filter === 'active' ? '보내는 정기배송이 없어요' : '쉬는 정기배송이 없어요'} />
        ) : (
          <Table>
            <thead>
              <tr>
                <th>받는 분</th>
                <th>상자</th>
                <th>주기</th>
                <th>{filter === 'active' ? '다음 배송' : '상태'}</th>
                <th data-align="end" className="admin-wide">
                  보낸 횟수
                </th>
                <th data-align="end">한 번 결제</th>
                <th>
                  <span className="admin-sr-only">작업</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((subscription) => {
                const customer = customers.find((candidate) => candidate.name === subscription.name);
                const missing = blocked(subscription);
                return (
                  <tr key={subscription.id}>
                    <th scope="row">
                      {customer ? <a href={`#/customers/${customer.id}`}>{subscription.name}</a> : subscription.name}
                    </th>
                    <td>
                      {describeLines(subscription.items, beans)}
                      {missing && <span className="admin-negative"> · {missing.name} 판매 중지</span>}
                    </td>
                    <td>{subscription.weeks}주마다</td>
                    <td>
                      {subscription.paused ? (
                        <Badge dot color="grey">
                          쉬는 중
                        </Badge>
                      ) : (
                        dayLabel(subscription.nextInDays)
                      )}
                    </td>
                    <td data-align="end" className="admin-wide">
                      {subscription.sent}번
                    </td>
                    <td data-align="end">{won(priceOfLines(subscription.items, beans))}</td>
                    <td data-align="end">
                      <Menu.Root>
                        <Menu.Trigger
                          render={<IconButton size="sm" aria-label={`${subscription.name} 님 정기배송 작업`} />}
                        >
                          <DotsIcon />
                        </Menu.Trigger>
                        <Menu.Content align="end">
                          {!subscription.paused && (
                            <Menu.Item
                              onClick={() => {
                                skipNext(subscription.id);
                                toast.show({
                                  title: `${subscription.name} 님의 다음 상자를 건너뛰었어요`,
                                  description: `다음 배송은 ${dayLabel(subscription.nextInDays + subscription.weeks * 7)}이에요`,
                                });
                              }}
                            >
                              다음 배송 건너뛰기
                            </Menu.Item>
                          )}
                          <Menu.Item
                            onClick={() => {
                              const weeks = subscription.weeks === 2 ? 4 : 2;
                              setWeeks(subscription.id, weeks);
                              toast.show({ title: `${weeks}주마다 보내도록 바꿨어요` });
                            }}
                          >
                            {subscription.weeks === 2 ? '4주' : '2주'}마다 보내기
                          </Menu.Item>
                          <Menu.Separator />
                          {subscription.paused ? (
                            <Menu.Item
                              onClick={() => {
                                setPaused(subscription.id, false);
                                toast.show({
                                  title: `${subscription.name} 님의 정기배송을 다시 시작했어요`,
                                  type: 'success',
                                });
                              }}
                            >
                              다시 시작
                            </Menu.Item>
                          ) : (
                            <Menu.Item onClick={() => setPausing(subscription)}>쉬기</Menu.Item>
                          )}
                        </Menu.Content>
                      </Menu.Root>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </Table>
        )}
      </Card>

      <Text as="p" level="st10" color="alternative">
        주기나 상자 구성은 고객이 쇼핑몰에서 직접 바꿀 수 있어요. 여기서 바꾸면 고객에게 알림이 가요.
      </Text>

      <ConfirmDialog
        open={pausing !== null}
        onOpenChange={(open) => !open && setPausing(null)}
        title={`${pausing?.name ?? ''} 님의 정기배송을 쉴까요?`}
        description="다시 시작할 때까지 결제와 배송이 멈춰요. 이미 만든 주문은 그대로 나가요."
        confirmLabel="쉬기"
        cancelLabel="닫기"
        onConfirm={() => {
          if (!pausing) return;
          setPaused(pausing.id, true);
          toast.show({ title: `${pausing.name} 님의 정기배송을 쉬어요` });
          setPausing(null);
        }}
      />
    </div>
  );
}
