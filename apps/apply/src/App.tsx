import {
  applyTheme,
  ConfirmDialog,
  ProgressBar,
  SegmentedControl,
  Text,
  TextButton,
  type Theme,
  useToast,
} from '@jspiner/self-hosted-ui';
import { type FormEvent, useEffect, useRef, useState } from 'react';
import {
  type FieldName,
  firstInvalidStep,
  type StepId,
  startOfDay,
  stepFields,
  steps,
  timeText,
  validateStep,
} from './form';
import { Actions, fieldId, MobileProvider, type StepProps, useIsMobile } from './parts';
import { go, redirect, useRoute } from './route';
import { Agreements } from './steps/Agreements';
import { Applicant } from './steps/Applicant';
import { Done } from './steps/Done';
import { ExperienceStep } from './steps/Experience';
import { Plan } from './steps/Plan';
import { Review } from './steps/Review';
import { useDraft } from './useDraft';

const themes = [
  { value: 'system', label: '자동' },
  { value: 'light', label: '밝게' },
  { value: 'dark', label: '어둡게' },
] as const;

const SUBMIT_TIME = 1100;

/** Puts focus on a field's control. A group (radios, checkboxes, the slider) takes it on its first control. */
const focusField = (field: FieldName) => {
  const element = document.getElementById(fieldId(field));
  (element?.querySelector<HTMLElement>('input, textarea, button') ?? element)?.focus();
};

const firstInvalidField = (step: StepId, errors: ReturnType<typeof validateStep>) =>
  stepFields[step].find((field) => errors[field]);

export function App() {
  const route = useRoute();
  const mobile = useIsMobile();
  const toast = useToast();
  const { draft, reached, savedAt, result, set, reach, reset, submit } = useDraft();
  const [theme, setTheme] = useState<Theme>('system');

  // Which messages may show: a field's after it was left, a whole step's after 다음 was pressed on it.
  const [touched, setTouched] = useState<ReadonlySet<FieldName>>(() => new Set());
  const [checked, setChecked] = useState<ReadonlySet<StepId>>(() => new Set());

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmingReset, setConfirmingReset] = useState(false);
  const lockerCheckFailed = useRef(false);
  const pendingFocus = useRef<FieldName | null>(null);
  const shownRoute = useRef(route);

  const started = savedAt !== null || reached > 1;

  useEffect(() => applyTheme(theme), [theme]);

  // An address the applicant cannot be on yet (a later step, or the result before sending) goes to where they are.
  useEffect(() => {
    if (route === 'done') {
      if (!result) redirect(reached);
    } else if (route === null || route > reached) {
      // Someone who comes back after sending, with no new draft begun, sees their result.
      redirect(result && !started ? 'done' : reached);
    }
  }, [route, reached, result, started]);

  // After a step change, focus goes to the field that needs fixing, or to the step's title so reading starts there.
  useEffect(() => {
    if (shownRoute.current === route) return;
    shownRoute.current = route;
    setSubmitError(null);
    const field = pendingFocus.current;
    pendingFocus.current = null;
    if (field) focusField(field);
    else document.getElementById('apply-title')?.focus();
  }, [route]);

  const today = startOfDay(new Date());
  const step = typeof route === 'number' && route <= reached ? route : null;
  const errors = step ? validateStep(step, draft, today) : {};

  const stepProps: StepProps = {
    draft,
    set,
    error: (field) => (touched.has(field) || (step !== null && checked.has(step)) ? errors[field] : undefined),
    touch: (field) => setTouched((current) => (current.has(field) ? current : new Set(current).add(field))),
  };

  const clearMessages = () => {
    setTouched(new Set());
    setChecked(new Set());
    setSubmitError(null);
    lockerCheckFailed.current = false;
  };

  const next = (from: StepId) => {
    setChecked((current) => new Set(current).add(from));
    const invalid = firstInvalidField(from, validateStep(from, draft, today));
    if (invalid) {
      focusField(invalid);
      return;
    }
    const following = (from + 1) as StepId;
    reach(following);
    go(following);
  };

  const send = () => {
    if (submitting) return;
    // An answer can stop holding after its step was passed: a start date that is now too soon, a class that is over.
    const invalidStep = firstInvalidStep(draft, today);
    if (invalidStep) {
      setChecked((current) => new Set(current).add(invalidStep));
      pendingFocus.current = firstInvalidField(invalidStep, validateStep(invalidStep, draft, today)) ?? null;
      go(invalidStep);
      return;
    }
    setSubmitting(true);
    setSubmitError(null);
    // Stands in for the request to your server.
    window.setTimeout(() => {
      setSubmitting(false);
      if (!window.navigator.onLine) {
        setSubmitError('인터넷 연결이 끊겼어요. 연결을 확인한 뒤 다시 시도해 주세요.');
        return;
      }
      // The made-up failure: with a locker asked for, the first attempt cannot check the free lockers.
      if (draft.locker && !lockerCheckFailed.current) {
        lockerCheckFailed.current = true;
        setSubmitError('빈 사물함을 확인하지 못했어요. 쓴 내용은 그대로 있어요.');
        return;
      }
      submit();
      clearMessages();
      go('done');
    }, SUBMIT_TIME);
  };

  const startOver = () => {
    reset();
    clearMessages();
    if (route === 1) document.getElementById('apply-title')?.focus();
    else go(1);
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (step === 5) send();
    else if (step) next(step);
  };

  return (
    <MobileProvider value={mobile}>
      <div className="apply">
        <header className="apply-top">
          <div className="apply-top-row">
            <Text level="t6" weight="semibold" color="strong">
              나무결 목공방 <span className="apply-top-sub">회원 신청</span>
            </Text>
            {step && savedAt && <span className="apply-saved">자동 저장됨 · {timeText(savedAt)}</span>}
          </div>
          {step && (
            <>
              <nav aria-label="신청 단계">
                <ol className="apply-steps">
                  {steps.map((item) => {
                    const label = (
                      <>
                        <span className="apply-step-number">{item.id}</span>
                        <span className="apply-step-label">{item.label}</span>
                      </>
                    );
                    return (
                      <li key={item.id} data-current={item.id === step ? '' : undefined}>
                        {item.id === step ? (
                          <span aria-current="step">{label}</span>
                        ) : item.id <= reached ? (
                          <a href={`#/${item.id}`}>{label}</a>
                        ) : (
                          // A step not reached yet is text: its answers depend on the steps before it.
                          <span aria-disabled="true">{label}</span>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </nav>
              <ProgressBar
                size="sm"
                color="brand"
                value={step}
                max={steps.length}
                aria-label={`${steps.length}단계 가운데 ${step}단계`}
              />
            </>
          )}
        </header>

        <main className="apply-main">
          {step && (
            <form className="apply-form" onSubmit={onSubmit} noValidate>
              {step === 1 && <Applicant {...stepProps} />}
              {step === 2 && <Plan {...stepProps} />}
              {step === 3 && <ExperienceStep {...stepProps} />}
              {step === 4 && <Agreements {...stepProps} />}
              {step === 5 ? (
                <Review
                  draft={draft}
                  set={set}
                  submitting={submitting}
                  submitError={submitError}
                  onBack={() => go(4)}
                  onRetry={send}
                />
              ) : (
                <Actions back={step > 1 ? () => go((step - 1) as StepId) : undefined} submitLabel="다음" />
              )}
            </form>
          )}
          {route === 'done' && result && (
            <Done
              result={result}
              onNew={() => {
                reset();
                clearMessages();
                go(1);
              }}
            />
          )}
        </main>

        <footer className="apply-foot apply-no-print">
          <SegmentedControl aria-label="화면 밝기" size="sm" items={themes} value={theme} onValueChange={setTheme} />
          {step && started && (
            <TextButton size="sm" color="neutral" onClick={() => setConfirmingReset(true)}>
              처음부터 다시 쓰기
            </TextButton>
          )}
        </footer>
      </div>

      <ConfirmDialog
        open={confirmingReset}
        onOpenChange={setConfirmingReset}
        title="신청서를 처음부터 다시 쓸까요?"
        description="지금까지 쓴 내용이 지워지고 되돌릴 수 없어요."
        confirmLabel="다시 쓰기"
        cancelLabel="취소"
        tone="danger"
        onConfirm={() => {
          startOver();
          toast.show('쓴 내용을 지웠어요');
        }}
      />
    </MobileProvider>
  );
}
