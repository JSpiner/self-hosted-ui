import { Field, Select, TextInput } from '@jspiner/self-hosted-ui';
import { areas, formatBirth, formatPhone } from '../form';
import { fieldId, StepHead, type StepProps, useControlSize } from '../parts';

export function Applicant({ draft, set, error, touch }: StepProps) {
  const size = useControlSize();

  return (
    <>
      <StepHead title="신청자" description="심사 결과를 알려 드릴 분의 정보예요." />

      <Field id={fieldId('name')} label="이름" required error={error('name')}>
        <TextInput
          size={size}
          autoComplete="name"
          value={draft.name}
          onChange={(event) => set({ name: event.target.value })}
          onBlur={() => touch('name')}
        />
      </Field>

      <Field
        id={fieldId('phone')}
        label="연락처"
        required
        description="심사 결과를 이 번호로 문자 보내요"
        error={error('phone')}
      >
        <TextInput
          size={size}
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          placeholder="010-1234-5678"
          value={draft.phone}
          // Hyphens are put in as the digits arrive, so the user types only numbers.
          onChange={(event) => set({ phone: formatPhone(event.target.value) })}
          onBlur={() => touch('phone')}
        />
      </Field>

      <Field id={fieldId('email')} label="이메일" required description="결제 영수증을 보내요" error={error('email')}>
        <TextInput
          size={size}
          type="email"
          autoComplete="email"
          placeholder="name@example.com"
          value={draft.email}
          onChange={(event) => set({ email: event.target.value })}
          onBlur={() => touch('email')}
        />
      </Field>

      <Field
        id={fieldId('birth')}
        label="생년월일"
        required
        description="전동 공구를 쓰는 곳이라 만 19세부터 신청할 수 있어요"
        error={error('birth')}
      >
        <TextInput
          size={size}
          inputMode="numeric"
          autoComplete="bday"
          placeholder="1994.08.21"
          value={draft.birth}
          onChange={(event) => set({ birth: formatBirth(event.target.value) })}
          onBlur={() => touch('birth')}
        />
      </Field>

      <Field id={fieldId('area')} label="사는 동네" required error={error('area')}>
        <Select
          size={size}
          items={areas}
          value={draft.area || null}
          placeholder="동네 고르기"
          // A select has no blur to wait for: choosing is the moment the answer is given.
          onValueChange={(area) => {
            set({ area });
            touch('area');
          }}
        />
      </Field>
    </>
  );
}
