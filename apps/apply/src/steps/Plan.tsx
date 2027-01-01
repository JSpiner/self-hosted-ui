import { Checkbox, Field, Radio, RadioGroup, Slider, Switch, TextInput } from '@jspiner/self-hosted-ui';
import {
  courseTools,
  dayText,
  earliestStart,
  hoursAdvice,
  LOCKER_FEE,
  MAX_HOURS,
  MIN_HOURS,
  type PlanId,
  plans,
  startOfDay,
  toISO,
  tools,
  won,
} from '../form';
import { fieldId, Group, StepHead, type StepProps, useControlSize } from '../parts';

export function Plan({ draft, set, error, touch }: StepProps) {
  const size = useControlSize();
  const earliest = earliestStart(startOfDay(new Date()));
  const advice = hoursAdvice(draft);
  const needCourse = courseTools(draft.tools);

  const toggleTool = (id: string, checked: boolean) => {
    set({ tools: checked ? [...draft.tools, id] : draft.tools.filter((tool) => tool !== id) });
    touch('tools');
  };

  return (
    <>
      <StepHead title="이용 계획" />

      <Group id={fieldId('plan')} label="회원 종류" required error={error('plan')}>
        <RadioGroup
          aria-labelledby={`${fieldId('plan')}-label`}
          aria-describedby={error('plan') ? `${fieldId('plan')}-message` : undefined}
          aria-required="true"
          className="apply-options"
          value={draft.plan}
          onValueChange={(plan) => {
            set({ plan: plan as PlanId });
            touch('plan');
          }}
        >
          {plans.map((plan) => (
            <Radio key={plan.id} value={plan.id}>
              <span className="apply-option">
                <span className="apply-option-title">
                  {plan.name}
                  <span className="apply-option-price">월 {won(plan.price)}</span>
                </span>
                <span className="apply-option-sub">{plan.hours}</span>
                <span className="apply-option-sub">{plan.includes}</span>
              </span>
            </Radio>
          ))}
        </RadioGroup>
      </Group>

      <Field
        id={fieldId('startDate')}
        label="시작하고 싶은 날"
        required
        description={`${dayText(earliest)}부터 고를 수 있어요. 월요일은 쉬어요`}
        error={error('startDate')}
      >
        <TextInput
          size={size}
          type="date"
          min={toISO(earliest)}
          value={draft.startDate}
          onChange={(event) => set({ startDate: event.target.value })}
          onBlur={() => touch('startDate')}
        />
      </Field>

      <Group
        id={fieldId('hours')}
        label="한 주에 쓸 시간"
        aside={<span className="apply-figure">{draft.hours}시간</span>}
        // The sentence follows the slider. It turns into the error once the hours pass what the membership covers.
        description={advice.text}
        error={error('hours')}
      >
        <Slider
          aria-label="한 주에 쓸 시간"
          min={MIN_HOURS}
          max={MAX_HOURS}
          value={draft.hours}
          onValueChange={(hours) => set({ hours })}
          onValueCommitted={() => touch('hours')}
        />
      </Group>

      <Group
        id={fieldId('tools')}
        label="쓰려는 장비"
        required
        description={
          needCourse.length > 0
            ? `안전 교육이 필요한 장비(${needCourse.join(', ')})는 교육 2시간을 마친 뒤에 쓸 수 있어요. 교육 날짜는 심사 뒤에 문자로 정해요.`
            : undefined
        }
        error={error('tools')}
      >
        <div
          role="group"
          aria-labelledby={`${fieldId('tools')}-label`}
          aria-describedby={error('tools') || needCourse.length > 0 ? `${fieldId('tools')}-message` : undefined}
          className="apply-checks"
        >
          {tools.map((tool) => (
            <Checkbox
              key={tool.id}
              checked={draft.tools.includes(tool.id)}
              onChange={(event) => toggleTool(tool.id, event.target.checked)}
            >
              {tool.name}
              {tool.course && <span className="apply-tag">안전 교육 필요</span>}
            </Checkbox>
          ))}
        </div>
      </Group>

      <Group
        id={fieldId('locker')}
        label="개인 사물함"
        description={`월 ${won(LOCKER_FEE)}이 더해져요. 가로 40cm, 높이 60cm 한 칸에 공구와 작업복을 둘 수 있어요`}
      >
        <Switch
          aria-describedby={`${fieldId('locker')}-message`}
          checked={draft.locker}
          onChange={(event) => set({ locker: event.target.checked })}
        >
          사물함 쓰기
        </Switch>
      </Group>
    </>
  );
}
