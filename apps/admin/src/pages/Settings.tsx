import {
  Button,
  Card,
  ConfirmDialog,
  Field,
  Modal,
  Switch,
  Table,
  Text,
  TextButton,
  TextInput,
  useToast,
} from '@jspiner/self-hosted-ui';
import { type FormEvent, type ReactNode, useState } from 'react';
import { type Member, memberRoleLabel, type Notifications, won } from '../data';
import { PageHead } from '../parts';

/** A settings group: its name and what it changes on the left, its controls in a box on the right. */
function Group({
  title,
  description,
  action,
  flush = false,
  children,
}: {
  title: string;
  description: string;
  action?: ReactNode;
  flush?: boolean;
  children: ReactNode;
}) {
  return (
    <section className="admin-group">
      <div className="admin-group-head">
        <Text as="h2" level="t6" weight="semibold" color="strong">
          {title}
        </Text>
        <Text as="p" level="st10" color="alternative">
          {description}
        </Text>
        {action}
      </div>
      <Card padding={flush ? 'none' : 'lg'}>{children}</Card>
    </section>
  );
}

import { useStore } from '../store';

const notificationRows: { key: keyof Notifications; title: string; description: string }[] = [
  { key: 'newOrder', title: '새 주문', description: '주문이 들어올 때마다' },
  { key: 'lowStock', title: '생두 부족', description: '남은 생두가 기준보다 적어질 때' },
  { key: 'dailySummary', title: '하루 요약', description: '매일 저녁 6시에 그날의 주문과 매출' },
];

const toNumber = (text: string) => (/^\d+$/.test(text.trim()) ? Number(text) : Number.NaN);

export function Settings() {
  const toast = useToast();
  const { settings, saveSettings, members, invite, removeMember, notifications, setNotification } = useStore();

  const [pickupTime, setPickupTime] = useState(settings.pickupTime);
  const [fee, setFee] = useState(String(settings.fee));
  const [freeFrom, setFreeFrom] = useState(String(settings.freeFrom));
  const [lowStockKg, setLowStockKg] = useState(String(settings.lowStockKg));
  const [saving, setSaving] = useState(false);

  const feeError = Number.isNaN(toNumber(fee)) ? '숫자만 입력해 주세요' : undefined;
  const freeFromError = Number.isNaN(toNumber(freeFrom)) ? '숫자만 입력해 주세요' : undefined;
  const lowStockError = Number(lowStockKg) > 0 ? undefined : '0보다 큰 숫자로 입력해 주세요';
  const invalid = Boolean(feeError || freeFromError || lowStockError);
  const changed =
    pickupTime !== settings.pickupTime ||
    fee !== String(settings.fee) ||
    freeFrom !== String(settings.freeFrom) ||
    lowStockKg !== String(settings.lowStockKg);

  const save = (event: FormEvent) => {
    event.preventDefault();
    if (invalid) return;
    setSaving(true);
    // Stands in for the request to your server.
    window.setTimeout(() => {
      saveSettings({ pickupTime, fee: toNumber(fee), freeFrom: toNumber(freeFrom), lowStockKg: Number(lowStockKg) });
      setSaving(false);
      toast.show({ title: '설정을 저장했어요', type: 'success' });
    }, 600);
  };

  const [inviting, setInviting] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [leaving, setLeaving] = useState<Member | null>(null);

  const nameError = name.trim() === '' ? '이름을 입력해 주세요' : undefined;
  const emailError = !/^\S+@\S+\.\S+$/.test(email)
    ? '이메일 형식이 아니에요'
    : members.some((member) => member.email === email)
      ? '이미 초대한 이메일이에요'
      : undefined;

  const closeInvite = () => {
    setInviting(false);
    setName('');
    setEmail('');
    setSubmitted(false);
  };

  const submitInvite = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
    if (nameError || emailError) return;
    invite({ name: name.trim(), email, role: 'staff' });
    toast.show({ title: `${name.trim()} 님에게 초대 메일을 보냈어요`, type: 'success' });
    closeInvite();
  };

  return (
    <div className="admin-page admin-settings">
      <PageHead title="설정" />

      <Group title="배송" description="주문 금액과 '오늘' 화면이 이 값을 따라요.">
        <form className="admin-form" onSubmit={save} noValidate>
          <Field label="택배 수거 시각" description="'오늘' 화면에 이 시각까지 보낼 주문을 보여 줘요">
            <TextInput type="time" value={pickupTime} onChange={(event) => setPickupTime(event.target.value)} />
          </Field>
          <Field label="배송비" error={feeError}>
            <TextInput inputMode="numeric" trailing="원" value={fee} onChange={(event) => setFee(event.target.value)} />
          </Field>
          <Field
            label="무료 배송 기준"
            description={
              freeFromError ? undefined : `상품 금액이 ${won(toNumber(freeFrom))} 이상이면 배송비를 받지 않아요`
            }
            error={freeFromError}
          >
            <TextInput
              inputMode="numeric"
              trailing="원"
              value={freeFrom}
              onChange={(event) => setFreeFrom(event.target.value)}
            />
          </Field>
          <Field
            label="생두 부족 알림 기준"
            description="남은 생두가 이보다 적으면 '오늘' 화면에 알려요"
            error={lowStockError}
          >
            <TextInput
              inputMode="decimal"
              trailing="kg"
              value={lowStockKg}
              onChange={(event) => setLowStockKg(event.target.value)}
            />
          </Field>
          <div className="admin-actions">
            <Button type="submit" loading={saving} disabled={!changed || invalid}>
              저장
            </Button>
          </div>
        </form>
      </Group>

      <Group flush title="알림" description="대표의 이메일로 보내요. 켜고 끄면 바로 적용돼요.">
        <ul className="admin-switches">
          {notificationRows.map((row) => (
            <li key={row.key}>
              <span className="admin-lines">
                <span className="admin-lines-title">{row.title}</span>
                <span className="admin-lines-sub">{row.description}</span>
              </span>
              <Switch
                aria-label={row.title}
                checked={notifications[row.key]}
                onChange={(event) => setNotification(row.key, event.target.checked)}
              />
            </li>
          ))}
        </ul>
      </Group>

      <Group
        flush
        title="함께 쓰는 사람"
        description="직원은 주문과 원두를 다룰 수 있고, 설정은 대표만 바꿀 수 있어요."
        action={
          <Button variant="outline" onClick={() => setInviting(true)}>
            초대하기
          </Button>
        }
      >
        <Table>
          <thead>
            <tr>
              <th>이름</th>
              <th>이메일</th>
              <th>역할</th>
              <th>
                <span className="admin-sr-only">내보내기</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {members.map((member) => (
              <tr key={member.id}>
                <th scope="row">{member.name}</th>
                <td>{member.email}</td>
                <td>{memberRoleLabel[member.role]}</td>
                <td data-align="end">
                  {member.role === 'owner' ? (
                    <Text level="t6" color="assistive">
                      나
                    </Text>
                  ) : (
                    <TextButton size="sm" color="neutral" onClick={() => setLeaving(member)}>
                      내보내기
                    </TextButton>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Group>

      <Modal.Root open={inviting} onOpenChange={(open) => !open && closeInvite()}>
        <Modal.Content
          title="직원 초대하기"
          description="메일의 링크를 누르면 바로 들어올 수 있어요."
          size="sm"
          footer={
            <>
              <Modal.Close render={<Button variant="outline" />}>닫기</Modal.Close>
              <Button type="submit" form="invite-form">
                초대 메일 보내기
              </Button>
            </>
          }
        >
          <form id="invite-form" className="admin-form" onSubmit={submitInvite} noValidate>
            <Field label="이름" required error={submitted ? nameError : undefined}>
              <TextInput value={name} onChange={(event) => setName(event.target.value)} autoComplete="off" />
            </Field>
            <Field label="이메일" required error={submitted ? emailError : undefined}>
              <TextInput
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="off"
              />
            </Field>
          </form>
        </Modal.Content>
      </Modal.Root>

      <ConfirmDialog
        open={leaving !== null}
        onOpenChange={(open) => !open && setLeaving(null)}
        title={`${leaving?.name ?? ''} 님을 내보낼까요?`}
        description="바로 로그인할 수 없게 돼요. 다시 초대하면 돌아올 수 있어요."
        confirmLabel="내보내기"
        cancelLabel="닫기"
        tone="danger"
        onConfirm={() => {
          if (!leaving) return;
          removeMember(leaving.id);
          toast.show({ title: `${leaving.name} 님을 내보냈어요` });
        }}
      />
    </div>
  );
}
