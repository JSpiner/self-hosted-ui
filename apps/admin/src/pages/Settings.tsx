import {
  Button,
  Divider,
  Field,
  Radio,
  RadioGroup,
  SectionHeader,
  Select,
  Switch,
  TextArea,
  TextInput,
  useToast,
} from '@jspiner/self-hosted-ui';
import { type FormEvent, useState } from 'react';

const timezones = [
  { value: 'Asia/Seoul', label: '서울 (UTC+9)' },
  { value: 'Asia/Tokyo', label: '도쿄 (UTC+9)' },
  { value: 'UTC', label: 'UTC' },
];

export function Settings() {
  const toast = useToast();
  const [saving, setSaving] = useState(false);

  const save = (event: FormEvent) => {
    event.preventDefault();
    setSaving(true);
    // Stands in for a request to a server.
    window.setTimeout(() => {
      setSaving(false);
      toast.show({ title: '설정을 저장했어요', type: 'success' });
    }, 900);
  };

  return (
    <form className="admin-card admin-settings" onSubmit={save}>
      <SectionHeader className="admin-section" title="가게 정보" />
      <div className="admin-form">
        <Field label="가게 이름" required>
          <TextInput defaultValue="샘플 상점" />
        </Field>
        <Field label="소개" description="고객에게 보여 줘요">
          <TextArea autoGrow rows={3} defaultValue="책상 위를 정리하는 물건을 팔아요." />
        </Field>
        <Field label="시간대">
          <Select items={timezones} defaultValue="Asia/Seoul" />
        </Field>
      </div>

      <Divider />

      <SectionHeader className="admin-section" title="알림" description="바꾸면 바로 적용돼요" />
      <div className="admin-form">
        <Switch defaultChecked>새 주문이 들어오면 메일 받기</Switch>
        <Switch defaultChecked>재고가 5개 아래로 내려가면 알림 받기</Switch>
        <Switch>주간 요약 받기</Switch>
      </div>

      <Divider />

      <SectionHeader className="admin-section" title="주문 자동 확정" />
      <RadioGroup aria-label="주문 자동 확정" defaultValue="7">
        <Radio value="3">배송 완료 3일 뒤</Radio>
        <Radio value="7">배송 완료 7일 뒤</Radio>
        <Radio value="never">자동으로 확정하지 않기</Radio>
      </RadioGroup>

      <div className="admin-settings-actions">
        <Button type="submit" loading={saving}>
          저장
        </Button>
      </div>
    </form>
  );
}
