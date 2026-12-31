import {
  Badge,
  Button,
  Field,
  Modal,
  SectionHeader,
  Select,
  Switch,
  Table,
  TextInput,
  useToast,
} from '@jspiner/self-hosted-ui';
import { type FormEvent, useState } from 'react';
import { initialMembers, type MemberRole, memberRoleLabel } from '../data';

const roles = (Object.keys(memberRoleLabel) as MemberRole[]).map((value) => ({ value, label: memberRoleLabel[value] }));

export function Members() {
  const toast = useToast();
  const [members, setMembers] = useState(initialMembers);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<MemberRole>('viewer');
  const [submitted, setSubmitted] = useState(false);

  const nameError = name.trim() === '' ? '이름을 입력해 주세요' : undefined;
  const emailError = /^\S+@\S+\.\S+$/.test(email) ? undefined : '이메일 형식이 아니에요';

  const reset = () => {
    setName('');
    setEmail('');
    setRole('viewer');
    setSubmitted(false);
  };

  const invite = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
    if (nameError || emailError) return;
    setMembers((list) => [...list, { id: Date.now(), name: name.trim(), email, role, active: true }]);
    toast.show({ title: `${name.trim()} 님을 초대했어요`, type: 'success' });
    setOpen(false);
    reset();
  };

  return (
    <section className="admin-card">
      <SectionHeader
        className="admin-section"
        title="구성원"
        description={`${members.length}명`}
        action={
          <Button size="md" onClick={() => setOpen(true)}>
            초대하기
          </Button>
        }
      />
      <Table>
        <thead>
          <tr>
            <th>이름</th>
            <th>이메일</th>
            <th>역할</th>
            <th>상태</th>
            <th data-align="end">사용</th>
          </tr>
        </thead>
        <tbody>
          {members.map((member) => (
            <tr key={member.id}>
              <th scope="row">{member.name}</th>
              <td>{member.email}</td>
              <td>
                <Select
                  aria-label={`${member.name} 역할`}
                  items={roles}
                  value={member.role}
                  disabled={member.role === 'owner'}
                  onValueChange={(value) =>
                    setMembers((list) => list.map((item) => (item.id === member.id ? { ...item, role: value } : item)))
                  }
                />
              </td>
              <td>
                <Badge color={member.active ? 'green' : 'grey'}>{member.active ? '사용 중' : '중지됨'}</Badge>
              </td>
              <td data-align="end">
                <Switch
                  aria-label={`${member.name} 사용`}
                  size="sm"
                  checked={member.active}
                  disabled={member.role === 'owner'}
                  onChange={(event) =>
                    setMembers((list) =>
                      list.map((item) => (item.id === member.id ? { ...item, active: event.target.checked } : item)),
                    )
                  }
                />
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Modal.Root
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          if (!next) reset();
        }}
      >
        <Modal.Content
          title="구성원 초대하기"
          description="초대받은 분에게 메일을 보내요."
          footer={
            <>
              <Modal.Close render={<Button size="md" variant="weak" color="neutral" />}>취소</Modal.Close>
              <Button size="md" type="submit" form="invite-form">
                초대하기
              </Button>
            </>
          }
        >
          <form id="invite-form" className="admin-form" onSubmit={invite} noValidate>
            <Field label="이름" required error={submitted ? nameError : undefined}>
              <TextInput value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" />
            </Field>
            <Field label="이메일" required error={submitted ? emailError : undefined}>
              <TextInput
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
              />
            </Field>
            <Field label="역할" description="나중에 바꿀 수 있어요">
              <Select items={roles.filter((item) => item.value !== 'owner')} value={role} onValueChange={setRole} />
            </Field>
          </form>
        </Modal.Content>
      </Modal.Root>
    </section>
  );
}
