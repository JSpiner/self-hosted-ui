/*
 * Everything the application knows that is not a screen: the draft's shape, the shop's
 * made-up price list, validation per step and the formatting of dates, phones and amounts.
 * All of it is pure, so a server can run the same checks.
 */

export type StepId = 1 | 2 | 3 | 4 | 5;
export type PlanId = 'weekday' | 'evening' | 'full';
export type Experience = 'first' | 'hobby' | 'pro';

export interface Draft {
  name: string;
  /** `010-1234-5678` */
  phone: string;
  email: string;
  /** `1994.08.21` */
  birth: string;
  area: string;

  plan: PlanId | '';
  /** `2027-01-06`, the value of a date input. */
  startDate: string;
  hours: number;
  tools: string[];
  locker: boolean;

  experience: Experience | '';
  /** Asked when the applicant is new to woodworking. */
  classSlot: string;
  /** Asked when it is a hobby. */
  madeBefore: string;
  /** Asked when it is their job. */
  license: string;
  intro: string;
  wish: string;

  agreeSafety: boolean;
  agreeTerms: boolean;
  agreeNews: boolean;
  emergencyName: string;
  emergencyPhone: string;

  prepay: boolean;
}

export type FieldName = keyof Draft;
export type Errors = Partial<Record<FieldName, string>>;

export const emptyDraft: Draft = {
  name: '',
  phone: '',
  email: '',
  birth: '',
  area: '',
  plan: '',
  startDate: '',
  hours: 6,
  tools: [],
  locker: false,
  experience: '',
  classSlot: '',
  madeBefore: '',
  license: '',
  intro: '',
  wish: '',
  agreeSafety: false,
  agreeTerms: false,
  agreeNews: false,
  emergencyName: '',
  emergencyPhone: '',
  prepay: false,
};

export const steps: { id: StepId; label: string }[] = [
  { id: 1, label: '신청자' },
  { id: 2, label: '이용 계획' },
  { id: 3, label: '경험' },
  { id: 4, label: '안전과 약관' },
  { id: 5, label: '확인' },
];

/** The fields of each step in the order they appear, which is the order focus looks for the first error. */
export const stepFields: Record<StepId, FieldName[]> = {
  1: ['name', 'phone', 'email', 'birth', 'area'],
  2: ['plan', 'startDate', 'hours', 'tools'],
  3: ['experience', 'classSlot', 'madeBefore', 'intro', 'wish'],
  4: ['agreeSafety', 'agreeTerms', 'emergencyName', 'emergencyPhone'],
  5: [],
};

/* The shop */

export const areas = [
  '성수동',
  '옥수동',
  '금호동',
  '행당동',
  '응봉동',
  '왕십리',
  '자양동',
  '구의동',
  '그 밖의 지역',
].map((area) => ({ value: area, label: area }));

export interface Plan {
  id: PlanId;
  name: string;
  price: number;
  hours: string;
  /** Hours a week the membership covers. */
  cap: number;
  includes: string;
}

const full: Plan = {
  id: 'full',
  name: '자유 이용',
  price: 160_000,
  hours: '화–일 10시–22시',
  cap: 40,
  includes: '시간 제한 없음, 자투리 목재 무료, 작업물 보관 선반 1칸',
};

export const plans: Plan[] = [
  {
    id: 'weekday',
    name: '평일 낮',
    price: 90_000,
    hours: '화–금 10시–17시',
    cap: 8,
    includes: '한 주 8시간까지, 수공구와 작업대',
  },
  {
    id: 'evening',
    name: '저녁·주말',
    price: 120_000,
    hours: '화–금 18시–22시, 토·일 10시–20시',
    cap: 12,
    includes: '한 주 12시간까지, 자투리 목재 무료',
  },
  full,
];

export const planOf = (id: PlanId | '') => plans.find((plan) => plan.id === id);

export const MIN_HOURS = 2;
export const MAX_HOURS = 30;

export const tools = [
  { id: 'tablesaw', name: '테이블쏘', course: true },
  { id: 'bandsaw', name: '밴드쏘', course: true },
  { id: 'planer', name: '자동 대패', course: true },
  { id: 'lathe', name: '목선반', course: true },
  { id: 'drill', name: '드릴 프레스', course: false },
  { id: 'sander', name: '벨트 샌딩기', course: false },
  { id: 'bench', name: '수공구 작업대', course: false },
];

export const toolNames = (ids: string[]) => tools.filter((tool) => ids.includes(tool.id)).map((tool) => tool.name);
export const courseTools = (ids: string[]) =>
  tools.filter((tool) => tool.course && ids.includes(tool.id)).map((tool) => tool.name);

export const LOCKER_FEE = 15_000;
export const PREPAY_MONTHS = 3;
export const PREPAY_RATE = 0.1;

export const experiences: { value: Experience; label: string }[] = [
  { value: 'first', label: '처음' },
  { value: 'hobby', label: '취미로 조금' },
  { value: 'pro', label: '일로 함' },
];

export const INTRO_MIN = 20;
export const INTRO_LIMIT = 300;
export const WISH_LIMIT = 200;

export const ADULT_AGE = 19;

/* Dates. A day is a local date at midnight; the draft keeps it as text. */

const DAY = ['일', '월', '화', '수', '목', '금', '토'];
const MONDAY = 1;

export const startOfDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());

export const addDays = (date: Date, days: number) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);

const pad = (value: number) => String(value).padStart(2, '0');

/** `2027-01-06`, what a date input reads and writes. */
export const toISO = (date: Date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

/** Reads `2027-01-06` or `1994.08.21`. Returns null for a day that does not exist, such as 2월 30일. */
export const parseDate = (text: string): Date | null => {
  const match = /^(\d{4})[-.](\d{2})[-.](\d{2})$/.exec(text);
  if (!match) return null;
  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])];
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day ? date : null;
};

/** `1월 6일(수)` */
export const dayText = (date: Date) => `${date.getMonth() + 1}월 ${date.getDate()}일(${DAY[date.getDay()]})`;

/** `오후 3:12` */
export const timeText = (date: Date) =>
  new Intl.DateTimeFormat('ko-KR', { hour: 'numeric', minute: '2-digit' }).format(date);

const isOpen = (date: Date) => date.getDay() !== MONDAY;

const nextOpenDay = (date: Date) => {
  let next = addDays(date, 1);
  while (!isOpen(next)) next = addDays(next, 1);
  return next;
};

/** Staff answer within two days the shop is open. */
export const reviewBy = (submitted: Date) => nextOpenDay(nextOpenDay(startOfDay(submitted)));

/** A membership can start the first open day after the answer. */
export const earliestStart = (today: Date) => nextOpenDay(reviewBy(today));

const ageOn = (birth: Date, today: Date) => {
  const hadBirthday =
    today.getMonth() > birth.getMonth() ||
    (today.getMonth() === birth.getMonth() && today.getDate() >= birth.getDate());
  return today.getFullYear() - birth.getFullYear() - (hadBirthday ? 0 : 1);
};

/** The beginner class runs on Wednesday evenings and Saturday mornings. The next six are on offer. */
export const classSlots = (today: Date) => {
  const slots: { value: string; label: string }[] = [];
  for (let date = earliestStart(today); slots.length < 6; date = addDays(date, 1)) {
    if (date.getDay() === 3) slots.push({ value: `${toISO(date)}T19:30`, label: `${dayText(date)} 저녁 7시 30분` });
    if (date.getDay() === 6) slots.push({ value: `${toISO(date)}T10:00`, label: `${dayText(date)} 오전 10시` });
  }
  return slots;
};

/* Formatting as the user types. Only digits count, so pasting `01012345678` or `010 1234 5678` both work. */

export const formatPhone = (text: string) => {
  const digits = text.replace(/\D/g, '').slice(0, 11);
  if (digits.length < 4) return digits;
  if (digits.length < 8) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  // Ten digits is the older 3-3-4 form.
  const middle = digits.length === 11 ? 7 : 6;
  return `${digits.slice(0, 3)}-${digits.slice(3, middle)}-${digits.slice(middle)}`;
};

export const formatBirth = (text: string) => {
  const digits = text.replace(/\D/g, '').slice(0, 8);
  if (digits.length < 5) return digits;
  if (digits.length < 7) return `${digits.slice(0, 4)}.${digits.slice(4)}`;
  return `${digits.slice(0, 4)}.${digits.slice(4, 6)}.${digits.slice(6)}`;
};

export const won = (amount: number) => `${amount.toLocaleString('ko-KR')}원`;

/* Validation. A message says what is wrong and what to do about it. */

const phonePattern = /^01[016789]-\d{3,4}-\d{4}$/;

const phoneError = (phone: string, empty: string) => {
  if (phone === '') return empty;
  if (!phonePattern.test(phone)) return '휴대폰 번호 형식이 아니에요. 010으로 시작하는 번호를 끝까지 입력해 주세요';
  return undefined;
};

const birthError = (birth: string, today: Date) => {
  if (birth === '') return '생년월일을 입력해 주세요';
  const date = parseDate(birth);
  if (!date || date > today || date.getFullYear() < 1900) {
    return '없는 날짜예요. 1994.08.21처럼 여덟 자리로 입력해 주세요';
  }
  if (ageOn(date, today) < ADULT_AGE) return `만 ${ADULT_AGE}세부터 신청할 수 있어요`;
  return undefined;
};

const startDateError = (startDate: string, today: Date) => {
  if (startDate === '') return '시작하고 싶은 날을 골라 주세요';
  const date = parseDate(startDate);
  if (!date) return '없는 날짜예요. 달력에서 다시 골라 주세요';
  const earliest = earliestStart(today);
  if (date < earliest) return `심사에 이틀이 걸려요. ${dayText(earliest)}부터 고를 수 있어요`;
  if (!isOpen(date)) return '월요일은 공방이 쉬어요. 다른 요일로 골라 주세요';
  return undefined;
};

/** The sentence under the hours slider: which membership the hours fit, or why the chosen one does not. */
export const hoursAdvice = (draft: Pick<Draft, 'plan' | 'hours'>): { text: string; over: boolean } => {
  const { hours } = draft;
  const fits = plans.find((plan) => hours <= plan.cap) ?? full;
  const chosen = planOf(draft.plan);
  if (!chosen) {
    return { text: `한 주 ${hours}시간이면 ${fits.name} 회원(월 ${won(fits.price)})으로 쓸 수 있어요.`, over: false };
  }
  if (hours > chosen.cap) {
    return {
      text: `${chosen.name} 회원은 한 주 ${chosen.cap}시간까지 쓸 수 있어요. 시간을 줄이거나 ${fits.name} 회원으로 바꿔 주세요.`,
      over: true,
    };
  }
  if (fits.price < chosen.price) {
    return {
      text: `한 주 ${hours}시간은 ${fits.name} 회원(월 ${won(fits.price)})으로도 쓸 수 있어요. 오는 시간대가 맞는지 확인해 보세요.`,
      over: false,
    };
  }
  return { text: `한 주 ${hours}시간은 ${chosen.name} 회원으로 쓸 수 있어요.`, over: false };
};

const put = (errors: Errors, field: FieldName, message: string | undefined) => {
  if (message) errors[field] = message;
};

export const validateStep = (step: StepId, draft: Draft, today: Date): Errors => {
  const errors: Errors = {};

  if (step === 1) {
    put(errors, 'name', draft.name.trim() === '' ? '이름을 입력해 주세요' : undefined);
    put(errors, 'phone', phoneError(draft.phone, '연락처를 입력해 주세요'));
    put(
      errors,
      'email',
      draft.email.trim() === ''
        ? '이메일을 입력해 주세요'
        : /^\S+@\S+\.\S+$/.test(draft.email.trim())
          ? undefined
          : '이메일 형식이 아니에요. name@example.com처럼 입력해 주세요',
    );
    put(errors, 'birth', birthError(draft.birth, today));
    put(errors, 'area', draft.area === '' ? '사는 동네를 골라 주세요' : undefined);
  }

  if (step === 2) {
    put(errors, 'plan', draft.plan === '' ? '회원 종류를 골라 주세요' : undefined);
    put(errors, 'startDate', startDateError(draft.startDate, today));
    const advice = hoursAdvice(draft);
    put(errors, 'hours', advice.over ? advice.text : undefined);
    put(errors, 'tools', draft.tools.length === 0 ? '쓰려는 장비를 하나 이상 골라 주세요' : undefined);
  }

  if (step === 3) {
    put(errors, 'experience', draft.experience === '' ? '목공 경험을 골라 주세요' : undefined);
    if (draft.experience === 'first') {
      const offered = classSlots(today).some((slot) => slot.value === draft.classSlot);
      put(errors, 'classSlot', offered ? undefined : '입문 수업 시간을 골라 주세요');
    }
    if (draft.experience === 'hobby') {
      put(errors, 'madeBefore', draft.madeBefore.trim() === '' ? '만들어 본 것을 하나만 적어 주세요' : undefined);
    }
    if (draft.experience === 'pro') {
      const length = draft.intro.trim().length;
      put(
        errors,
        'intro',
        length < INTRO_MIN
          ? `하는 작업을 ${INTRO_MIN}자 이상으로 소개해 주세요. 지금 ${length}자예요`
          : draft.intro.length > INTRO_LIMIT
            ? `${INTRO_LIMIT}자까지 쓸 수 있어요. ${draft.intro.length - INTRO_LIMIT}자를 줄여 주세요`
            : undefined,
      );
    }
    put(
      errors,
      'wish',
      draft.wish.length > WISH_LIMIT
        ? `${WISH_LIMIT}자까지 쓸 수 있어요. ${draft.wish.length - WISH_LIMIT}자를 줄여 주세요`
        : undefined,
    );
  }

  if (step === 4) {
    put(errors, 'agreeSafety', draft.agreeSafety ? undefined : '안전 수칙에 동의해야 신청할 수 있어요');
    put(errors, 'agreeTerms', draft.agreeTerms ? undefined : '이용 약관에 동의해야 신청할 수 있어요');
    put(errors, 'emergencyName', draft.emergencyName.trim() === '' ? '비상 연락처의 이름을 입력해 주세요' : undefined);
    put(
      errors,
      'emergencyPhone',
      phoneError(draft.emergencyPhone, '비상 연락처의 번호를 입력해 주세요') ??
        (draft.emergencyPhone === draft.phone
          ? '신청자의 연락처와 같아요. 다른 사람의 번호를 입력해 주세요'
          : undefined),
    );
  }

  return errors;
};

/** The first step whose answers no longer hold, or null when the application can be sent. */
export const firstInvalidStep = (draft: Draft, today: Date): StepId | null =>
  steps.map((step) => step.id).find((id) => Object.keys(validateStep(id, draft, today)).length > 0) ?? null;

/* Price */

export interface Price {
  membership: number;
  locker: number;
  /** Taken off the membership fee when three months are paid at once. */
  discount: number;
  monthly: number;
  /** What is paid on the first visit. */
  firstPayment: number;
}

export const priceOf = (draft: Pick<Draft, 'plan' | 'locker' | 'prepay'>): Price => {
  const membership = planOf(draft.plan)?.price ?? 0;
  const locker = draft.locker ? LOCKER_FEE : 0;
  const discount = draft.prepay ? Math.round(membership * PREPAY_RATE) : 0;
  const monthly = membership + locker - discount;
  return { membership, locker, discount, monthly, firstPayment: monthly * (draft.prepay ? PREPAY_MONTHS : 1) };
};

/* The finished application */

export interface Result {
  /** `NG-270102-0417` */
  number: string;
  /** ISO time. */
  submittedAt: string;
  draft: Draft;
}

export const applicationNumber = (at: Date) => {
  const day = `${String(at.getFullYear()).slice(2)}${pad(at.getMonth() + 1)}${pad(at.getDate())}`;
  const serial = String(Math.floor(Math.random() * 9000) + 1000);
  return `NG-${day}-${serial}`;
};
