import { Card, Checkbox, Collapse, Field, TextButton, TextInput } from '@jspiner/self-hosted-ui';
import { useState } from 'react';
import { type Draft, formatPhone } from '../form';
import { fieldId, Section, StepHead, type StepProps, useControlSize } from '../parts';

type AgreementField = 'agreeSafety' | 'agreeTerms' | 'agreeNews';

const agreements: { field: AgreementField; title: string; required: boolean; body: string[] }[] = [
  {
    field: 'agreeSafety',
    title: '안전 수칙',
    required: true,
    body: [
      '전동 공구를 쓸 때는 보안경과 귀마개를 쓰고, 긴 머리는 묶고, 장갑과 늘어지는 소매는 벗어요.',
      '테이블쏘, 밴드쏘, 자동 대패, 목선반은 안전 교육을 마친 회원만 쓸 수 있어요. 교육을 마치면 회원 카드에 표시해 드려요.',
      '술을 마셨거나 졸음이 오는 약을 먹은 날에는 전동 공구를 쓰지 않아요.',
      '다쳤거나 장비가 평소와 다르면 작업을 멈추고 바로 직원에게 알려요. 수칙을 어겨 다른 회원이 위험해지면 이용을 멈출 수 있어요.',
    ],
  },
  {
    field: 'agreeTerms',
    title: '이용 약관과 개인정보 수집',
    required: true,
    body: [
      '회원비는 매달 시작일과 같은 날에 결제해요. 그만둘 때는 다음 결제일 7일 전까지 알려 주세요.',
      '쓰지 않은 달의 회원비는 돌려 드려요. 선납 할인을 받았다면 할인받은 금액을 빼고 돌려 드려요.',
      '이름, 연락처, 이메일, 생년월일, 비상 연락처를 회원 관리와 사고 대응에 써요. 회원을 그만두고 1년이 지나면 지워요.',
      '공방에 두고 간 목재와 작업물은 30일 동안 보관해요.',
    ],
  },
  {
    field: 'agreeNews',
    title: '수업과 행사 소식 받기',
    required: false,
    body: ['한 달에 한두 번 새 수업, 목재 공동 구매, 회원 전시 소식을 문자로 보내요. 언제든 그만 받을 수 있어요.'],
  },
];

export function Agreements({ draft, set, error, touch }: StepProps) {
  const size = useControlSize();
  const [open, setOpen] = useState<AgreementField | null>(null);

  const checked = agreements.filter((agreement) => draft[agreement.field]).length;
  const all = checked === agreements.length;

  const setAll = (value: boolean) => {
    const patch: Partial<Draft> = {};
    for (const agreement of agreements) patch[agreement.field] = value;
    set(patch);
    touch('agreeSafety');
    touch('agreeTerms');
  };

  return (
    <>
      <StepHead title="안전과 약관" />

      <Section title="동의">
        <Card padding="none" className="apply-agreements">
          {/* Some but not all checked shows a dash; pressing it then checks the rest. */}
          <Checkbox size={size} checked={all} indeterminate={checked > 0 && !all} onChange={() => setAll(!all)}>
            <span className="apply-agree-all">모두 동의</span>
          </Checkbox>
          <ul className="apply-agreement-list">
            {agreements.map((agreement) => {
              const message = agreement.required ? error(agreement.field) : undefined;
              const expanded = open === agreement.field;
              return (
                <li key={agreement.field}>
                  <div className="apply-agreement">
                    <Checkbox
                      size={size}
                      id={fieldId(agreement.field)}
                      checked={draft[agreement.field]}
                      required={agreement.required}
                      aria-invalid={message ? true : undefined}
                      aria-describedby={message ? `${fieldId(agreement.field)}-message` : undefined}
                      onChange={(event) => {
                        set({ [agreement.field]: event.target.checked });
                        touch(agreement.field);
                      }}
                    >
                      {agreement.title}
                      <span className="apply-tag">{agreement.required ? '필수' : '선택'}</span>
                    </Checkbox>
                    <TextButton
                      size="sm"
                      color="neutral"
                      aria-expanded={expanded}
                      aria-controls={`${fieldId(agreement.field)}-body`}
                      aria-label={`${agreement.title} ${expanded ? '내용 접기' : '내용 보기'}`}
                      onClick={() => setOpen(expanded ? null : agreement.field)}
                    >
                      {expanded ? '접기' : '내용 보기'}
                    </TextButton>
                  </div>
                  {message && (
                    <p id={`${fieldId(agreement.field)}-message`} className="apply-message" data-error="" role="alert">
                      {message}
                    </p>
                  )}
                  <Collapse open={expanded} id={`${fieldId(agreement.field)}-body`}>
                    <ol className="apply-terms">
                      {agreement.body.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ol>
                  </Collapse>
                </li>
              );
            })}
          </ul>
        </Card>
      </Section>

      <Section title="비상 연락처">
        <Field
          id={fieldId('emergencyName')}
          label="이름"
          required
          description="작업 중에 다쳤을 때만 연락해요"
          error={error('emergencyName')}
        >
          <TextInput
            size={size}
            value={draft.emergencyName}
            onChange={(event) => set({ emergencyName: event.target.value })}
            onBlur={() => touch('emergencyName')}
          />
        </Field>
        <Field
          id={fieldId('emergencyPhone')}
          label="연락처"
          required
          description="신청자와 다른 번호여야 해요"
          error={error('emergencyPhone')}
        >
          <TextInput
            size={size}
            type="tel"
            inputMode="numeric"
            placeholder="010-1234-5678"
            value={draft.emergencyPhone}
            onChange={(event) => set({ emergencyPhone: formatPhone(event.target.value) })}
            onBlur={() => touch('emergencyPhone')}
          />
        </Field>
      </Section>
    </>
  );
}
