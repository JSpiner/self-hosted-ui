import {
  Button,
  Card,
  ConfirmDialog,
  Field,
  IconButton,
  Menu,
  Modal,
  Select,
  Table,
  Text,
  TextArea,
  TextInput,
  useToast,
} from '@jspiner/self-hosted-ui';
import { type FormEvent, useState } from 'react';
import { carriers, eul, kg, priceOf, roastPlan, sizeLabel, totalsOf, won } from '../data';
import { BeanChip, DotsIcon, Empty, Lines, PageHead, Panel, StatusBadge } from '../parts';
import { useStore } from '../store';

export function OrderDetail({ id }: { id: string }) {
  const toast = useToast();
  const { orders, beans, customers, settings, accept, ship, complete, cancel, setMemo } = useStore();
  const order = orders.find((candidate) => candidate.id === id);
  const customer = customers.find((candidate) => candidate.name === order?.name);

  const [shipping, setShipping] = useState(false);
  const [carrier, setCarrier] = useState('CJ대한통운');
  const [tracking, setTracking] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [cancelling, setCancelling] = useState(false);
  const [memo, setMemoDraft] = useState(order?.memo ?? '');

  if (!order) {
    return (
      <div className="admin-page">
        <PageHead title={`주문 ${eul(id)} 찾을 수 없어요`} back={{ href: '#/orders?tab=all', label: '주문' }} />
        <Empty title="주문 번호를 다시 확인해 주세요">
          <a href="#/orders?tab=all">전체 주문에서 찾기</a>
        </Empty>
      </div>
    );
  }

  const totals = totalsOf(order, beans, settings);
  const canCancel = order.status === 'paid' || order.status === 'preparing';
  const short =
    canCancel &&
    roastPlan(orders, beans).filter(
      (line) => line.short > 0 && order.items.some((item) => item.beanId === line.bean.id),
    );

  const digits = tracking.replace(/[\s-]/g, '');
  const trackingError = /^\d{10,14}$/.test(digits) ? undefined : '숫자 10~14자리로 입력해 주세요';

  const submitShipping = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
    if (trackingError) return;
    ship(order.id, carrier, digits);
    setShipping(false);
    toast.show({ title: `주문 ${eul(order.id)} 보냈어요`, type: 'success' });
  };

  const action =
    order.status === 'paid' ? (
      <Button
        onClick={() => {
          accept([order.id]);
          toast.show({ title: '준비를 시작했어요', type: 'success' });
        }}
      >
        준비 시작
      </Button>
    ) : order.status === 'preparing' ? (
      <Button onClick={() => setShipping(true)}>송장 번호 입력</Button>
    ) : order.status === 'shipping' ? (
      <Button
        variant="outline"
        onClick={() => {
          complete(order.id);
          toast.show({ title: '배송 완료로 바꿨어요', type: 'success' });
        }}
      >
        배송 완료 처리
      </Button>
    ) : null;

  return (
    <div className="admin-page">
      <PageHead
        back={{
          href: `#/orders?tab=${order.status === 'done' || order.status === 'cancelled' ? 'closed' : order.status}`,
          label: '주문',
        }}
        title={
          <span className="admin-title-badge">
            주문 {order.id}
            <StatusBadge status={order.status} />
          </span>
        }
        description={`11.${order.day} ${order.time} 결제${order.subscription ? ' · 정기배송' : ''}`}
        action={
          <>
            {action}
            {canCancel && (
              <Menu.Root>
                <Menu.Trigger render={<IconButton aria-label="다른 작업" />}>
                  <DotsIcon />
                </Menu.Trigger>
                <Menu.Content align="end">
                  <Menu.Item tone="danger" onClick={() => setCancelling(true)}>
                    주문 취소
                  </Menu.Item>
                </Menu.Content>
              </Menu.Root>
            )}
          </>
        }
      />

      {short && short.length > 0 && (
        <p className="admin-alert" role="status">
          {short.map((line) => `${line.bean.name} 생두가 ${kg(line.short)} 모자라요.`).join(' ')} 생두가 들어오면{' '}
          <a href="#/beans">원두에서 입고를 기록</a>해 주세요.
        </p>
      )}

      <div className="admin-detail">
        <div className="admin-detail-main">
          <Panel title="상품" flush>
            <Table>
              <thead>
                <tr>
                  <th>원두</th>
                  <th>분쇄</th>
                  <th data-align="end">수량</th>
                  <th data-align="end">금액</th>
                </tr>
              </thead>
              <tbody>
                {order.items.map((item) => {
                  const bean = beans.find((candidate) => candidate.id === item.beanId);
                  return (
                    <tr key={`${item.beanId}-${item.size}-${item.grind}`}>
                      <th scope="row">
                        <span className="admin-bean-cell">
                          {bean && <BeanChip bean={bean} />}
                          <Lines
                            title={`${bean?.name ?? item.beanId} ${sizeLabel(item.size)}`}
                            sub={bean?.note ?? ''}
                          />
                        </span>
                      </th>
                      <td>{item.grind}</td>
                      <td data-align="end">{item.quantity}</td>
                      <td data-align="end">{bean ? won(priceOf(bean, item.size) * item.quantity) : ''}</td>
                    </tr>
                  );
                })}
              </tbody>
            </Table>
            <dl className="admin-sum">
              <dt>상품 금액</dt>
              <dd>{won(totals.items)}</dd>
              <dt>배송비</dt>
              <dd>{totals.shipping === 0 ? '무료' : won(totals.shipping)}</dd>
              {totals.discount > 0 && (
                <>
                  <dt>할인</dt>
                  <dd>-{won(totals.discount)}</dd>
                </>
              )}
              <dt className="admin-sum-total">결제 금액</dt>
              <dd className="admin-sum-total">{won(totals.paid)}</dd>
            </dl>
          </Panel>

          <Panel title="진행 기록">
            <ol className="admin-history">
              {[...order.history].reverse().map((entry) => (
                <li key={`${entry.at}-${entry.text}`}>
                  <Text level="t6" color="normal">
                    {entry.text}
                  </Text>
                  <Text level="st10" color="alternative" className="admin-history-at">
                    {entry.at}
                  </Text>
                </li>
              ))}
            </ol>
          </Panel>
        </div>

        <aside className="admin-detail-side">
          <Panel title="받는 분">
            <dl className="admin-facts">
              <dt>이름</dt>
              <dd>{customer ? <a href={`#/customers/${customer.id}`}>{order.name}</a> : order.name}</dd>
              <dt>연락처</dt>
              <dd>{order.phone}</dd>
              <dt>주소</dt>
              <dd>{order.address}</dd>
              {order.request && (
                <>
                  <dt>배송 요청</dt>
                  <dd>{order.request}</dd>
                </>
              )}
              {order.tracking && (
                <>
                  <dt>송장</dt>
                  <dd>
                    {order.carrier} {order.tracking}
                  </dd>
                </>
              )}
            </dl>
          </Panel>

          <Card padding="md" className="admin-memo">
            <Field label="메모" description="직원만 볼 수 있어요">
              <TextArea autoGrow rows={2} value={memo} onChange={(event) => setMemoDraft(event.target.value)} />
            </Field>
            {memo !== order.memo && (
              <div className="admin-actions">
                <Button
                  size="sm"
                  onClick={() => {
                    setMemo(order.id, memo);
                    toast.show({ title: '메모를 저장했어요', type: 'success' });
                  }}
                >
                  메모 저장
                </Button>
                <Button size="sm" variant="outline" onClick={() => setMemoDraft(order.memo)}>
                  되돌리기
                </Button>
              </div>
            )}
          </Card>
        </aside>
      </div>

      <Modal.Root
        open={shipping}
        onOpenChange={(open) => {
          setShipping(open);
          if (!open) setSubmitted(false);
        }}
      >
        <Modal.Content
          title="송장 번호 입력"
          description="고객에게 배송 시작 문자를 보내요."
          size="sm"
          footer={
            <>
              <Modal.Close render={<Button variant="outline" />}>닫기</Modal.Close>
              <Button type="submit" form="ship-form">
                발송 처리
              </Button>
            </>
          }
        >
          <form id="ship-form" className="admin-form" onSubmit={submitShipping} noValidate>
            <Field label="택배사">
              <Select items={carriers} value={carrier} onValueChange={setCarrier} />
            </Field>
            <Field label="송장 번호" required error={submitted ? trackingError : undefined}>
              <TextInput
                inputMode="numeric"
                autoComplete="off"
                value={tracking}
                onChange={(event) => setTracking(event.target.value)}
              />
            </Field>
          </form>
        </Modal.Content>
      </Modal.Root>

      <ConfirmDialog
        open={cancelling}
        onOpenChange={setCancelling}
        title={`주문 ${eul(order.id)} 취소할까요?`}
        description={`${order.name} 님에게 ${won(totals.paid)}을 환불해요. 취소한 주문은 되돌릴 수 없어요.`}
        confirmLabel="주문 취소"
        cancelLabel="닫기"
        tone="danger"
        onConfirm={() => {
          cancel(order.id, won(totals.paid));
          toast.show({ title: `주문 ${eul(order.id)} 취소했어요` });
        }}
      />
    </div>
  );
}
