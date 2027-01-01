import { AnimatedNumber, Checkbox, Text, TextButton } from '@jspiner/self-hosted-ui';
import { type Draft, PREPAY_MONTHS, PREPAY_RATE, planOf, priceOf, won } from '../form';
import { Actions, StepHead, useControlSize } from '../parts';
import { PriceTable, Summary } from './Summary';

export function Review({
  draft,
  set,
  submitting,
  submitError,
  onBack,
  onRetry,
}: {
  draft: Draft;
  set: (patch: Partial<Draft>) => void;
  submitting: boolean;
  /** Why the last attempt failed. The entered data is untouched. */
  submitError: string | null;
  onBack: () => void;
  onRetry: () => void;
}) {
  const size = useControlSize();
  const price = priceOf(draft);
  const saving = Math.round((planOf(draft.plan)?.price ?? 0) * PREPAY_RATE);

  return (
    <>
      <StepHead
        title="확인"
        description="신청하면 직원이 이틀 안에 심사하고 문자로 알려 드려요. 결제는 첫 방문 때 해요."
      />

      <Summary draft={draft} editable />

      <section className="apply-block">
        <div className="apply-block-head">
          <Text as="h2" level="t6" weight="semibold" color="strong">
            매달 내는 금액
          </Text>
        </div>
        <Checkbox
          size={size}
          className="apply-prepay"
          checked={draft.prepay}
          onChange={(event) => set({ prepay: event.target.checked })}
        >
          {PREPAY_MONTHS}개월분을 한 번에 내기
          <span className="apply-check-sub">회원비가 매달 {won(saving)} 줄어요</span>
        </Checkbox>
        <PriceTable draft={draft} />
      </section>

      <Actions
        back={onBack}
        submitLabel="신청하기"
        loading={submitting}
        note={
          // The failure is reported where the button is, with the way to try again. Nothing above was cleared.
          submitError ? (
            <p className="apply-submit-error" role="alert">
              {submitError}{' '}
              <TextButton size="sm" color="danger" underline onClick={onRetry}>
                다시 시도
              </TextButton>
            </p>
          ) : (
            <p className="apply-total">
              한 달 <AnimatedNumber value={price.monthly} />원
            </p>
          )
        }
      />
    </>
  );
}
