import { Field, SegmentedControl, Select, TextArea, TextInput } from '@jspiner/self-hosted-ui';
import { classSlots, type Experience, experiences, INTRO_LIMIT, INTRO_MIN, startOfDay, WISH_LIMIT } from '../form';
import { fieldId, Group, StepHead, type StepProps, useControlSize } from '../parts';

/** A field's message with the number of characters used at the end of its line. The count turns red past the limit. */
function counted(message: string, length: number, limit: number) {
  return (
    <span className="apply-counted">
      <span>{message}</span>
      <span className="apply-count" data-over={length > limit ? '' : undefined}>
        <span className="apply-sr-only">쓴 글자 수 </span>
        {length}/{limit}
      </span>
    </span>
  );
}

export function ExperienceStep({ draft, set, error, touch }: StepProps) {
  const size = useControlSize();
  const slots = classSlots(startOfDay(new Date()));
  const introError = error('intro');
  const wishError = error('wish');

  return (
    <>
      <StepHead title="경험" description="경험에 따라 첫 방문 때 함께 할 일이 달라져요." />

      <Group id={fieldId('experience')} label="목공 경험" required error={error('experience')}>
        {/* An empty value is passed on purpose: nothing is chosen until the applicant chooses. */}
        <SegmentedControl<Experience | ''>
          aria-labelledby={`${fieldId('experience')}-label`}
          aria-describedby={error('experience') ? `${fieldId('experience')}-message` : undefined}
          fullWidth
          items={experiences}
          value={draft.experience}
          onValueChange={(experience) => {
            set({ experience });
            touch('experience');
          }}
        />
      </Group>

      {draft.experience === 'first' && (
        <Field
          id={fieldId('classSlot')}
          label="입문 수업"
          required
          description="3시간 동안 수공구 쓰는 법과 공방 규칙을 배워요. 회원비에 들어 있어요"
          error={error('classSlot')}
        >
          <Select
            size={size}
            items={slots}
            // A slot saved in an old draft may be over by now; it then reads as not chosen.
            value={slots.some((slot) => slot.value === draft.classSlot) ? draft.classSlot : null}
            placeholder="수업 시간 고르기"
            onValueChange={(classSlot) => {
              set({ classSlot });
              touch('classSlot');
            }}
          />
        </Field>
      )}

      {draft.experience === 'hobby' && (
        <Field
          id={fieldId('madeBefore')}
          label="만들어 본 것"
          required
          description="어떤 장비부터 안내할지 정하는 데 써요"
          error={error('madeBefore')}
        >
          <TextInput
            size={size}
            placeholder="도마, 2단 책장"
            value={draft.madeBefore}
            onChange={(event) => set({ madeBefore: event.target.value })}
            onBlur={() => touch('madeBefore')}
          />
        </Field>
      )}

      {draft.experience === 'pro' && (
        <>
          <Field id={fieldId('license')} label="보유 자격" description="없으면 비워 두세요">
            <TextInput
              size={size}
              placeholder="목공예기능사"
              value={draft.license}
              onChange={(event) => set({ license: event.target.value })}
            />
          </Field>
          <Field
            id={fieldId('intro')}
            label="작업 소개"
            required
            description={counted(
              `주로 만드는 것과 쓰는 장비를 ${INTRO_MIN}자 이상으로 적어 주세요`,
              draft.intro.length,
              INTRO_LIMIT,
            )}
            error={introError && counted(introError, draft.intro.length, INTRO_LIMIT)}
          >
            {/* No maxLength: text past the limit stays and the message says how much to cut. */}
            <TextArea
              rows={4}
              autoGrow
              value={draft.intro}
              onChange={(event) => set({ intro: event.target.value })}
              onBlur={() => touch('intro')}
            />
          </Field>
        </>
      )}

      <Field
        id={fieldId('wish')}
        label="만들고 싶은 것"
        description={counted('적어 주시면 첫 방문 때 맞는 목재를 준비해 둬요', draft.wish.length, WISH_LIMIT)}
        error={wishError && counted(wishError, draft.wish.length, WISH_LIMIT)}
      >
        <TextArea
          rows={3}
          autoGrow
          value={draft.wish}
          onChange={(event) => {
            set({ wish: event.target.value });
            // An optional field has nothing to check on blur, so the limit is checked as it is passed.
            touch('wish');
          }}
        />
      </Field>
    </>
  );
}
