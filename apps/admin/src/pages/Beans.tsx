import {
  Button,
  Card,
  Field,
  Modal,
  ProgressBar,
  Switch,
  Table,
  Text,
  TextInput,
  useToast,
} from '@jspiner/self-hosted-ui';
import { type FormEvent, useState } from 'react';
import { type Bean, greenFor, kg, roastPlan, won } from '../data';
import { BeanChip, Lines, PageHead } from '../parts';
import { useStore } from '../store';

/** How many 200g bags the green stock makes, after roasting loss. */
const bags = (bean: Bean) => Math.floor(bean.greenGrams / greenFor(200));

export function Beans() {
  const toast = useToast();
  const { orders, beans, restock, setSelling } = useStore();
  const [target, setTarget] = useState<Bean | null>(null);
  const [amount, setAmount] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const plan = roastPlan(orders, beans);
  const kilograms = Number(amount);
  const amountError = amount.trim() !== '' && kilograms > 0 ? undefined : '0보다 큰 숫자로 입력해 주세요';

  const close = () => {
    setTarget(null);
    setAmount('');
    setSubmitted(false);
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
    if (amountError || !target) return;
    restock(target.id, Math.round(kilograms * 1000));
    toast.show({ title: `${target.name} 생두 ${kilograms}kg을 더했어요`, type: 'success' });
    close();
  };

  return (
    <div className="admin-page">
      <PageHead title="원두" description="주문이 들어오면 볶아서 보내기 때문에 재고는 생두 무게로만 세요." />

      <Card padding="none">
        <Table>
          <thead>
            <tr>
              <th>원두</th>
              <th data-align="end">200g 가격</th>
              <th data-align="end">남은 생두</th>
              <th data-align="end">볶을 주문에 드는 양</th>
              <th>
                <span className="admin-sr-only">입고</span>
              </th>
              <th data-align="end">판매</th>
            </tr>
          </thead>
          <tbody>
            {beans.map((bean) => {
              const line = plan.find((candidate) => candidate.bean.id === bean.id);
              return (
                <tr key={bean.id}>
                  <th scope="row">
                    <span className="admin-bean-cell">
                      <BeanChip bean={bean} />
                      <Lines title={bean.name} sub={bean.note} />
                    </span>
                  </th>
                  <td data-align="end">{won(bean.price)}</td>
                  <td data-align="end">
                    {bean.greenGrams === 0 ? (
                      <Text level="t6" color="negative">
                        없음
                      </Text>
                    ) : (
                      <Lines title={kg(bean.greenGrams)} sub={`200g ${bags(bean)}봉지`} />
                    )}
                  </td>
                  <td data-align="end">
                    {line ? (
                      <span className="admin-meter">
                        <span>
                          {kg(line.green)}
                          {line.short > 0 && <span className="admin-negative"> · {kg(line.short)} 부족</span>}
                        </span>
                        <ProgressBar
                          aria-label={`${bean.name} 남은 생두에서 쓰는 양`}
                          size="sm"
                          color={line.short > 0 ? 'negative' : 'brand'}
                          value={Math.min(line.green, bean.greenGrams)}
                          max={Math.max(bean.greenGrams, 1)}
                        />
                      </span>
                    ) : (
                      <Text level="t6" color="assistive">
                        주문 없음
                      </Text>
                    )}
                  </td>
                  <td data-align="end">
                    <Button size="sm" variant="outline" onClick={() => setTarget(bean)}>
                      입고 기록
                    </Button>
                  </td>
                  <td data-align="end">
                    <Switch
                      aria-label={`${bean.name} 판매`}
                      size="sm"
                      checked={bean.selling}
                      onChange={(event) => {
                        setSelling(bean.id, event.target.checked);
                        toast.show({
                          title: event.target.checked
                            ? `${bean.name} 판매를 시작했어요`
                            : `${bean.name} 판매를 멈췄어요. 이미 받은 주문은 그대로예요`,
                        });
                      }}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </Table>
      </Card>

      <Modal.Root open={target !== null} onOpenChange={(open) => !open && close()}>
        <Modal.Content
          title="생두 입고 기록"
          description={target ? `${target.name} · 지금 ${kg(target.greenGrams)} 있어요` : undefined}
          size="sm"
          footer={
            <>
              <Modal.Close render={<Button variant="outline" />}>닫기</Modal.Close>
              <Button type="submit" form="restock-form">
                재고에 더하기
              </Button>
            </>
          }
        >
          <form id="restock-form" className="admin-form" onSubmit={submit} noValidate>
            <Field label="들어온 양" required error={submitted ? amountError : undefined}>
              <TextInput
                inputMode="decimal"
                autoComplete="off"
                trailing="kg"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
              />
            </Field>
          </form>
        </Modal.Content>
      </Modal.Root>
    </div>
  );
}
