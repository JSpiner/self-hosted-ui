// Everything here is made up for the sample: the gym, the people, the classes and the prices.

/** The sample is frozen at one moment so the numbers on every screen agree with each other. */
export const today = { year: 2026, month: 3, day: 12 };
/** 14:22 on that day. One class starts in 8 minutes and another within 2 hours, so every booking rule shows. */
export const now = { hour: 14, minute: 22 };

export const member = { name: '서하늘', phone: '010-****-2917', since: '2024년 9월부터 다녔어요' };

/* Days. A day is stored as an offset from today: 0 is today, 2 is the day after tomorrow, -2 is two days ago. */

const weekdays = ['일', '월', '화', '수', '목', '금', '토'];

export const dateOf = (day: number) => {
  const date = new Date(today.year, today.month - 1, today.day + day);
  return { month: date.getMonth() + 1, date: date.getDate(), weekday: weekdays[date.getDay()] };
};

/** "3월 12일 목요일" */
export const dayLabel = (day: number) => {
  const { month, date, weekday } = dateOf(day);
  return `${month}월 ${date}일 ${weekday}요일`;
};

/** "3월 12일" */
export const dateLabel = (day: number) => {
  const { month, date } = dateOf(day);
  return `${month}월 ${date}일`;
};

/** The days the class screen offers: today and the six after it. */
export const week = [0, 1, 2, 3, 4, 5, 6];

export const won = (amount: number) => `${amount.toLocaleString('ko-KR')}원`;

/* Classes */

export type ProgramId = 'basic' | 'footwork' | 'overhang' | 'lead' | 'endurance' | 'stretch';

export interface Program {
  name: string;
  level: '입문' | '초급' | '중급';
  minutes: number;
  /** Where in the gym the class meets. */
  wall: string;
  about: string;
}

export const programs: Record<ProgramId, Program> = {
  basic: {
    name: '볼더링 기초',
    level: '입문',
    minutes: 60,
    wall: 'A벽 (수직)',
    about: '매트에 안전하게 떨어지는 법과 기본 자세를 익히고 쉬운 문제 5개를 풀어요.',
  },
  footwork: {
    name: '발 쓰는 법',
    level: '초급',
    minutes: 60,
    wall: 'A벽 (수직)',
    about: '작은 홀드를 밟는 법과 발을 바꾸는 법을 연습해요. 팔 힘을 덜 쓰게 돼요.',
  },
  overhang: {
    name: '오버행 집중',
    level: '중급',
    minutes: 90,
    wall: 'C벽 (130도)',
    about: '기울어진 벽에서 몸을 붙이는 법을 연습해요. 빨강 난이도를 푸는 분에게 맞아요.',
  },
  lead: {
    name: '리드 입문',
    level: '중급',
    minutes: 90,
    wall: '리드벽 (12m)',
    about: '매듭과 확보를 배우고 줄을 걸며 한 번 올라요. 하네스는 빌려드려요.',
  },
  endurance: {
    name: '아침 지구력',
    level: '초급',
    minutes: 50,
    wall: 'B벽 (트래버스)',
    about: '쉬운 홀드로 벽을 가로지르며 쉬지 않고 오래 매달리는 힘을 길러요.',
  },
  stretch: {
    name: '퇴근길 스트레칭과 어깨 보강 운동',
    level: '입문',
    minutes: 40,
    wall: '2층 매트',
    about: '등반 뒤에 굳는 어깨와 손가락을 풀어요. 등반을 하지 않는 날에 와도 돼요.',
  },
};

export interface Session {
  id: string;
  day: number;
  /** "19:30" */
  start: string;
  program: ProgramId;
  coach: string;
  capacity: number;
  /** Seats taken by other members. This member's own seat comes from the reservations. */
  others: number;
  /** Other members waiting for a seat. */
  waiting: number;
}

const session = (
  day: number,
  start: string,
  program: ProgramId,
  coach: string,
  capacity: number,
  others: number,
  waiting = 0,
): Session => ({ id: `${day}-${start}`, day, start, program, coach, capacity, others, waiting });

export const sessions: Session[] = [
  // Past classes this member was booked into.
  session(-16, '19:30', 'basic', '한지우', 8, 6),
  session(-14, '19:30', 'basic', '한지우', 8, 7),
  session(-12, '10:00', 'basic', '오세린', 8, 7),
  session(-8, '19:30', 'basic', '한지우', 8, 5),
  session(-7, '20:30', 'overhang', '남궁민재', 6, 5),
  session(-5, '11:30', 'basic', '오세린', 8, 7),
  session(-2, '19:30', 'footwork', '박솔', 8, 4),

  // Today, Thursday.
  session(0, '07:00', 'endurance', '박솔', 10, 6),
  session(0, '10:30', 'basic', '오세린', 8, 3),
  session(0, '14:30', 'footwork', '박솔', 8, 5),
  session(0, '16:00', 'overhang', '남궁민재', 6, 4),
  session(0, '19:30', 'basic', '한지우', 8, 4),
  session(0, '20:30', 'lead', '남궁민재', 6, 6, 2),
  session(0, '21:00', 'stretch', '오세린', 10, 3),

  session(1, '07:00', 'endurance', '박솔', 10, 6),
  session(1, '12:10', 'basic', '오세린', 8, 8, 1),
  session(1, '19:30', 'footwork', '박솔', 8, 7),
  session(1, '20:30', 'overhang', '남궁민재', 6, 2),

  session(2, '10:00', 'basic', '한지우', 8, 8, 3),
  session(2, '11:30', 'basic', '오세린', 8, 5),
  session(2, '14:00', 'lead', '남궁민재', 6, 5),
  session(2, '16:00', 'overhang', '남궁민재', 6, 3),

  session(3, '10:00', 'basic', '한지우', 8, 4),
  session(3, '13:00', 'footwork', '박솔', 8, 0),

  // Day 4 has no classes: see `closedDays`.

  session(5, '07:00', 'endurance', '박솔', 10, 3),
  session(5, '19:30', 'footwork', '박솔', 8, 6),
  session(5, '21:00', 'stretch', '오세린', 10, 0),

  session(6, '07:00', 'endurance', '박솔', 10, 9),
  session(6, '19:30', 'overhang', '남궁민재', 6, 5),
  session(6, '20:30', 'basic', '한지우', 8, 3),
];

/** Days the gym runs no classes, with the reason shown in place of the list. */
export const closedDays: Record<number, string> = {
  4: '홀드를 교체하는 날이라 수업을 쉬어요. 자유 등반은 오후 2시부터 할 수 있어요.',
};

export const notice = {
  title: `${dateLabel(4)} 홀드 교체 안내`,
  date: dateLabel(-1),
  body: [
    `${dayLabel(4)}에 A벽과 C벽의 홀드를 모두 바꿔요. 이날은 수업이 없고, 자유 등반은 오후 2시부터 할 수 있어요.`,
    '지금 벽에 있는 문제는 전날 밤 10시까지 풀 수 있어요.',
  ],
};

const minutesOf = (time: string) => {
  const [hour = 0, minute = 0] = time.split(':').map(Number);
  return hour * 60 + minute;
};

const clock = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;

/** "19:30–20:30" */
export const timeRange = (item: Session) =>
  `${item.start}–${clock(minutesOf(item.start) + programs[item.program].minutes)}`;

/** Minutes from now until the class starts. Zero or less once it has started. */
export const minutesUntil = (item: Session) =>
  item.day * 24 * 60 + minutesOf(item.start) - (now.hour * 60 + now.minute);

export const sessionById = (id: string) => sessions.find((item) => item.id === id);

export const sessionsOn = (day: number) => sessions.filter((item) => item.day === day);

/* Reservations */

export type ReservationStatus = 'booked' | 'waiting' | 'attended' | 'noshow' | 'cancelled';

export interface Reservation {
  id: string;
  sessionId: string;
  status: ReservationStatus;
  /** Whether booking took one count from the pass. False for a waiting-list entry or an unlimited pass. */
  usedCount: boolean;
}

export const initialReservations: Reservation[] = [
  { id: 'r1', sessionId: '-16-19:30', status: 'attended', usedCount: true },
  { id: 'r2', sessionId: '-14-19:30', status: 'attended', usedCount: true },
  { id: 'r3', sessionId: '-12-10:00', status: 'attended', usedCount: true },
  { id: 'r4', sessionId: '-8-19:30', status: 'noshow', usedCount: true },
  { id: 'r5', sessionId: '-7-20:30', status: 'cancelled', usedCount: false },
  { id: 'r6', sessionId: '-5-11:30', status: 'attended', usedCount: true },
  { id: 'r7', sessionId: '-2-19:30', status: 'attended', usedCount: true },
  { id: 'r8', sessionId: '0-19:30', status: 'booked', usedCount: true },
  { id: 'r9', sessionId: '2-14:00', status: 'booked', usedCount: true },
];

export const pastStatusLabel: Record<Exclude<ReservationStatus, 'booked' | 'waiting'>, string> = {
  attended: '출석',
  noshow: '결석',
  cancelled: '취소',
};

/** This member's live reservation for a class, if there is one. */
export const reservationFor = (reservations: Reservation[], sessionId: string) =>
  reservations.find((item) => item.sessionId === sessionId && (item.status === 'booked' || item.status === 'waiting'));

export const seatsLeft = (item: Session, reservations: Reservation[]) =>
  item.capacity - item.others - (reservationFor(reservations, item.id)?.status === 'booked' ? 1 : 0);

/** Live reservations, soonest first. */
export const upcomingOf = (reservations: Reservation[]) =>
  reservations
    .filter((item) => item.status === 'booked' || item.status === 'waiting')
    .map((reservation) => ({ reservation, session: sessionById(reservation.sessionId) }))
    .filter((item): item is { reservation: Reservation; session: Session } => item.session !== undefined)
    .sort((a, b) => minutesUntil(a.session) - minutesUntil(b.session));

/** Everything that is over, latest first. */
export const pastOf = (reservations: Reservation[]) =>
  reservations
    .filter((item) => item.status !== 'booked' && item.status !== 'waiting')
    .map((reservation) => ({ reservation, session: sessionById(reservation.sessionId) }))
    .filter((item): item is { reservation: Reservation; session: Session } => item.session !== undefined)
    .sort((a, b) => minutesUntil(b.session) - minutesUntil(a.session));

/* Pass */

export interface Pass {
  /** Name of the count pass, as sold. */
  name: string;
  /** Counts left, and how many there were when the pass was last bought: the two ends of the bar on the home screen. */
  left: number;
  total: number;
  /** Last day the counts can be used. */
  countsUntil: number;
  /** Last day of an unlimited pass, or null without one. While it runs, booking takes no count. */
  unlimitedUntil: number | null;
  shoes: boolean;
  locker: boolean;
}

// 10 counts bought, 8 used: 5 classes attended, 1 missed, 2 booked ahead. The history above adds up to the same.
export const initialPass: Pass = {
  name: '10회권',
  left: 2,
  total: 10,
  countsUntil: 49,
  unlimitedUntil: null,
  shoes: false,
  locker: false,
};

export const isUnlimitedOn = (pass: Pass, day: number) => pass.unlimitedUntil !== null && day <= pass.unlimitedUntil;

/** A booking closes this many minutes before the class starts. */
export const closingMinutes = 10;
/** Cancelling later than this many minutes before the start does not give the count back. */
export const refundMinutes = 120;

export type BookingState =
  /** The class has started or is over. */
  | 'ended'
  | 'booked'
  | 'waiting'
  /** Starts within `closingMinutes`. */
  | 'closing'
  | 'full'
  /** Seats are left but the member has nothing to pay with. */
  | 'nopass'
  | 'open';

/** What the member can do with a class right now. The order is the order the reasons are checked in. */
export const bookingState = (item: Session, reservations: Reservation[], pass: Pass): BookingState => {
  const minutes = minutesUntil(item);
  if (minutes <= 0) return 'ended';
  const mine = reservationFor(reservations, item.id);
  if (mine) return mine.status === 'booked' ? 'booked' : 'waiting';
  if (minutes <= closingMinutes) return 'closing';
  if (seatsLeft(item, reservations) <= 0) return 'full';
  if (pass.left <= 0 && !isUnlimitedOn(pass, item.day)) return 'nopass';
  return 'open';
};

/** Whether cancelling this reservation now returns one count to the pass. */
export const refundsOnCancel = (reservation: Reservation, item: Session) =>
  reservation.usedCount && minutesUntil(item) >= refundMinutes;

/* Shop */

export type PlanId = 'single' | 'five' | 'ten' | 'month';

export interface Plan {
  id: PlanId;
  name: string;
  /** Counts in the pass, or null for unlimited entry. */
  counts: number | null;
  /** Days the pass is valid from the day it is bought. */
  days: number;
  price: number;
  note: string;
}

/** The pass most members buy, chosen when the shop opens. */
const tenPlan: Plan = {
  id: 'ten',
  name: '10회권',
  counts: 10,
  days: 90,
  price: 180000,
  note: '회당 18,000원 · 90일 안에 사용',
};

export const plans: Plan[] = [
  { id: 'single', name: '1회권', counts: 1, days: 30, price: 22000, note: '30일 안에 사용' },
  { id: 'five', name: '5회권', counts: 5, days: 60, price: 100000, note: '회당 20,000원 · 60일 안에 사용' },
  tenPlan,
  { id: 'month', name: '1개월 자유 이용권', counts: null, days: 30, price: 160000, note: '30일 동안 횟수 제한 없이' },
];

export const planById = (id: string) => plans.find((plan) => plan.id === id) ?? tenPlan;

/** Shoe rental is charged per visit on a count pass and as one fee on the unlimited pass. */
export const shoesPrice = (plan: Plan) => (plan.counts === null ? 25000 : plan.counts * 3000);
export const shoesNote = (plan: Plan) =>
  plan.counts === null ? '이용권 기간 동안' : `회당 3,000원 · ${plan.counts}회`;
export const lockerPrice = 10000;

export interface Purchase {
  planId: PlanId;
  shoes: boolean;
  locker: boolean;
}

export const totalOf = ({ planId, shoes, locker }: Purchase) => {
  const plan = planById(planId);
  return plan.price + (shoes ? shoesPrice(plan) : 0) + (locker ? lockerPrice : 0);
};

/** The pass after a purchase. Counts add to what is left; an unlimited pass starts today or extends the running one. */
export const passAfter = (pass: Pass, { planId, shoes, locker }: Purchase): Pass => {
  const plan = planById(planId);
  const extras = { shoes: pass.shoes || shoes, locker: pass.locker || locker };
  if (plan.counts === null) {
    return { ...pass, ...extras, unlimitedUntil: Math.max(pass.unlimitedUntil ?? 0, 0) + plan.days };
  }
  const left = pass.left + plan.counts;
  return {
    ...pass,
    ...extras,
    // Counts from two purchases are one balance, so the name of a single product no longer fits.
    name: pass.left > 0 ? '횟수권' : plan.name,
    left,
    total: left,
    countsUntil: pass.left > 0 ? Math.max(pass.countsUntil, plan.days) : plan.days,
  };
};

/** One line for places that only have room for the balance: "10회권 2회", "자유 이용권". */
export const passSummary = (pass: Pass) =>
  isUnlimitedOn(pass, 0) ? '자유 이용권' : pass.left > 0 ? `${pass.name} ${pass.left}회` : '없음';

/* House rules */

export const rules = [
  {
    title: '예약과 취소',
    body: `수업은 시작 ${closingMinutes}분 전까지 예약할 수 있어요. 시작 ${refundMinutes / 60}시간 전까지 취소하면 이용권 1회가 돌아오고, 그 뒤에 취소하면 돌아오지 않아요.`,
  },
  {
    title: '대기',
    body: '자리가 찬 수업은 대기할 수 있어요. 자리가 나면 순서대로 예약되고 그때 이용권 1회를 써요. 시작 2시간 전까지 자리가 나지 않으면 대기는 사라져요.',
  },
  {
    title: '지각과 결석',
    body: '수업에 10분 넘게 늦으면 안전 교육을 놓쳐서 들어올 수 없어요. 연락 없이 오지 않으면 결석으로 남고 이용권 1회는 돌아오지 않아요.',
  },
  {
    title: '이용권 기간',
    body: '횟수권은 산 날부터 기간 안에 써야 해요. 다쳐서 쉬어야 할 때는 진단서를 가져오면 한 번, 최대 30일까지 기간을 멈출 수 있어요.',
  },
];
