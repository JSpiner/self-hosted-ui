// Everything here is made up for the sample: the shop, the people, the addresses and the orders.

/** The sample is frozen on one working day so the numbers on every screen agree with each other. */
export const today = { month: 11, day: 18, weekday: '수요일' };

export type Size = 200 | 500 | 1000;
export type Grind = '홀빈' | '핸드드립' | '에스프레소' | '프렌치프레스';

export interface Bean {
  id: string;
  name: string;
  /** Process and roast level, as printed on the bag. */
  note: string;
  /** Price of a 200g bag. */
  price: number;
  /** Unroasted stock, in grams. Beans are roasted to order, so this is the only stock there is. */
  greenGrams: number;
  selling: boolean;
}

export const initialBeans: Bean[] = [
  {
    id: 'guji',
    name: '에티오피아 구지 우라가',
    note: '워시드 · 약배전',
    price: 16000,
    greenGrams: 4200,
    selling: true,
  },
  {
    id: 'huila',
    name: '콜롬비아 우일라 핑크 버번',
    note: '워시드 · 약배전',
    price: 19000,
    greenGrams: 900,
    selling: true,
  },
  { id: 'antigua', name: '과테말라 안티구아', note: '워시드 · 중배전', price: 14000, greenGrams: 12500, selling: true },
  { id: 'nyeri', name: '케냐 니에리 AA', note: '워시드 · 약배전', price: 18000, greenGrams: 6000, selling: true },
  { id: 'cerrado', name: '브라질 세하도', note: '내추럴 · 중강배전', price: 12000, greenGrams: 21000, selling: true },
  { id: 'decaf', name: '디카페인 콜롬비아', note: '슈가케인 · 중배전', price: 15000, greenGrams: 0, selling: false },
];

const sizeFactor: Record<Size, number> = { 200: 1, 500: 2.3, 1000: 4.4 };

export const priceOf = (bean: Bean, size: Size) => Math.round((bean.price * sizeFactor[size]) / 100) * 100;

export const sizeLabel = (size: Size) => (size === 1000 ? '1kg' : `${size}g`);

/** Roasting drives off about 15% of the weight, so 1kg of roasted coffee takes about 1.18kg of green beans. */
export const greenFor = (roastedGrams: number) => roastedGrams / 0.85;

export type OrderStatus = 'paid' | 'preparing' | 'shipping' | 'done' | 'cancelled';

export const statusLabel: Record<OrderStatus, string> = {
  paid: '새 주문',
  preparing: '준비 중',
  shipping: '배송 중',
  done: '배송 완료',
  cancelled: '취소',
};

export interface OrderItem {
  beanId: string;
  size: Size;
  grind: Grind;
  quantity: number;
}

export interface HistoryEntry {
  at: string;
  text: string;
}

export interface Order {
  id: string;
  /** Day of the month the order was paid; the sample stays inside one month. */
  day: number;
  time: string;
  status: OrderStatus;
  name: string;
  phone: string;
  address: string;
  /** What the customer wrote for the courier. */
  request?: string;
  subscription?: boolean;
  items: OrderItem[];
  discount: number;
  carrier?: string;
  tracking?: string;
  /** Staff-only note. */
  memo: string;
  history: HistoryEntry[];
}

export const carriers = ['CJ대한통운', '한진택배', '롯데택배', '우체국택배'].map((name) => ({
  value: name,
  label: name,
}));

const at = (day: number, time: string) => `${today.month}.${day} ${time}`;

type Seed = Omit<Order, 'history' | 'discount' | 'memo'> & {
  discount?: number;
  memo?: string;
  /** Extra steps after payment, oldest first. */
  steps?: HistoryEntry[];
};

const seed = ({ steps = [], discount = 0, memo = '', ...order }: Seed): Order => ({
  ...order,
  discount,
  memo,
  history: [{ at: at(order.day, order.time), text: '결제했어요' }, ...steps],
});

const item = (beanId: string, size: Size, grind: Grind, quantity = 1): OrderItem => ({
  beanId,
  size,
  grind,
  quantity,
});

export const initialOrders: Order[] = [
  seed({
    id: '20431',
    day: 18,
    time: '09:12',
    status: 'paid',
    name: '정유진',
    phone: '010-****-4821',
    address: '서울 마포구 성미산로 31길 8, 302호',
    request: '문 앞에 놓아 주세요',
    items: [item('guji', 200, '핸드드립')],
  }),
  seed({
    id: '20430',
    day: 18,
    time: '08:47',
    status: 'paid',
    name: '카페 느린오후 (배은서)',
    phone: '010-****-0937',
    address: '경기 고양시 일산동구 정발산로 44, 1층 느린오후',
    request: '오전 11시 이후에 가게 문을 열어요',
    items: [item('cerrado', 1000, '홀빈', 4), item('antigua', 1000, '홀빈', 2)],
    discount: 33440,
    memo: '거래처 10% 할인',
  }),
  seed({
    id: '20429',
    day: 17,
    time: '23:05',
    status: 'paid',
    name: 'Dana Whitfield',
    phone: '010-****-7710',
    address: '서울 용산구 회나무로 13가길 27, B동 201호',
    items: [item('nyeri', 200, '홀빈', 2), item('huila', 200, '홀빈')],
  }),
  seed({
    id: '20421',
    day: 15,
    time: '14:30',
    status: 'paid',
    name: '남궁솔',
    phone: '010-****-2264',
    address: '부산 수영구 광남로 78번길 5, 1203호',
    items: [item('huila', 500, '에스프레소', 2)],
    memo: '핑크 버번 생두 입고 기다리는 중',
  }),
  seed({
    id: '20428',
    day: 17,
    time: '19:40',
    status: 'preparing',
    name: '박서윤',
    phone: '010-****-3358',
    address: '인천 연수구 해돋이로 120, 804동 1502호',
    items: [item('antigua', 200, '핸드드립'), item('guji', 200, '핸드드립')],
    steps: [{ at: at(18, '08:20'), text: '준비를 시작했어요' }],
  }),
  seed({
    id: '20427',
    day: 17,
    time: '16:22',
    status: 'preparing',
    name: '이도윤',
    phone: '010-****-9046',
    address: '대전 유성구 어은로 52, 2층',
    items: [item('cerrado', 500, '프렌치프레스')],
    steps: [{ at: at(18, '08:20'), text: '준비를 시작했어요' }],
  }),
  seed({
    id: '20426',
    day: 17,
    time: '11:03',
    status: 'preparing',
    name: '최가람',
    phone: '010-****-5512',
    address: '서울 성북구 보문로 29길 16, 401호',
    request: '부재 시 경비실에 맡겨 주세요',
    items: [item('nyeri', 500, '홀빈')],
    steps: [{ at: at(18, '08:20'), text: '준비를 시작했어요' }],
  }),
  seed({
    id: '20425',
    day: 17,
    time: '09:15',
    status: 'preparing',
    name: '한지우',
    phone: '010-****-1870',
    address: '서울 은평구 연서로 17길 3, 가동 102호',
    subscription: true,
    items: [item('guji', 200, '홀빈', 3)],
    steps: [{ at: at(17, '10:02'), text: '준비를 시작했어요' }],
  }),
  seed({
    id: '20424',
    day: 16,
    time: '21:50',
    status: 'preparing',
    name: '윤태경',
    phone: '010-****-6693',
    address: '광주 동구 동계천로 91, 3층 사무실',
    items: [item('antigua', 1000, '에스프레소')],
    steps: [{ at: at(17, '10:02'), text: '준비를 시작했어요' }],
  }),
  seed({
    id: '20423',
    day: 16,
    time: '13:10',
    status: 'shipping',
    name: '서민재',
    phone: '010-****-4407',
    address: '경기 성남시 분당구 느티로 63, 507동 904호',
    items: [item('cerrado', 200, '핸드드립', 2)],
    carrier: 'CJ대한통운',
    tracking: '581422903317',
    steps: [
      { at: at(17, '10:02'), text: '준비를 시작했어요' },
      { at: at(17, '14:48'), text: '보냈어요 · CJ대한통운 581422903317' },
    ],
  }),
  seed({
    id: '20422',
    day: 16,
    time: '10:02',
    status: 'shipping',
    name: '강보라',
    phone: '010-****-8125',
    address: '제주 제주시 도령로 15길 22',
    request: '도착 전에 전화 주세요',
    items: [item('guji', 500, '홀빈'), item('nyeri', 200, '홀빈')],
    carrier: '우체국택배',
    tracking: '6089114025731',
    steps: [
      { at: at(16, '11:30'), text: '준비를 시작했어요' },
      { at: at(17, '14:48'), text: '보냈어요 · 우체국택배 6089114025731' },
    ],
  }),
  seed({
    id: '20420',
    day: 15,
    time: '12:44',
    status: 'shipping',
    name: '문예린',
    phone: '010-****-3091',
    address: '대구 중구 달구벌대로 447길 9, 201호',
    items: [item('antigua', 200, '프렌치프레스')],
    carrier: 'CJ대한통운',
    tracking: '581422871940',
    steps: [
      { at: at(16, '08:35'), text: '준비를 시작했어요' },
      { at: at(16, '14:52'), text: '보냈어요 · CJ대한통운 581422871940' },
    ],
  }),
  seed({
    id: '20419',
    day: 15,
    time: '09:31',
    status: 'shipping',
    name: '황보승',
    phone: '010-****-7468',
    address: '강원 춘천시 서부대성로 102, 나동 3호',
    subscription: true,
    items: [item('cerrado', 500, '홀빈'), item('guji', 200, '홀빈')],
    carrier: '한진택배',
    tracking: '420918336052',
    steps: [
      { at: at(16, '08:35'), text: '준비를 시작했어요' },
      { at: at(16, '14:52'), text: '보냈어요 · 한진택배 420918336052' },
    ],
  }),
  seed({
    id: '20418',
    day: 14,
    time: '20:16',
    status: 'done',
    name: '임채원',
    phone: '010-****-5936',
    address: '서울 강동구 진황도로 61길 40, 1104호',
    items: [item('nyeri', 200, '핸드드립')],
    carrier: 'CJ대한통운',
    tracking: '581422840118',
    steps: [
      { at: at(15, '08:40'), text: '준비를 시작했어요' },
      { at: at(15, '14:55'), text: '보냈어요 · CJ대한통운 581422840118' },
      { at: at(16, '13:21'), text: '배송이 끝났어요' },
    ],
  }),
  seed({
    id: '20417',
    day: 14,
    time: '15:02',
    status: 'done',
    name: '조하늘',
    phone: '010-****-2780',
    address: '경기 수원시 영통구 청명로 21, 3층',
    items: [item('antigua', 500, '에스프레소'), item('cerrado', 500, '에스프레소')],
    carrier: '롯데택배',
    tracking: '237045518896',
    steps: [
      { at: at(15, '08:40'), text: '준비를 시작했어요' },
      { at: at(15, '14:55'), text: '보냈어요 · 롯데택배 237045518896' },
      { at: at(17, '11:07'), text: '배송이 끝났어요' },
    ],
  }),
  seed({
    id: '20416',
    day: 13,
    time: '18:33',
    status: 'done',
    name: '카페 느린오후 (배은서)',
    phone: '010-****-0937',
    address: '경기 고양시 일산동구 정발산로 44, 1층 느린오후',
    items: [item('cerrado', 1000, '홀빈', 3)],
    discount: 15840,
    carrier: 'CJ대한통운',
    tracking: '581422809573',
    memo: '거래처 10% 할인',
    steps: [
      { at: at(14, '08:15'), text: '준비를 시작했어요' },
      { at: at(14, '14:50'), text: '보냈어요 · CJ대한통운 581422809573' },
      { at: at(15, '12:40'), text: '배송이 끝났어요' },
    ],
  }),
  seed({
    id: '20415',
    day: 13,
    time: '11:48',
    status: 'cancelled',
    name: '오지안',
    phone: '010-****-6157',
    address: '울산 남구 왕생로 88번길 14',
    items: [item('guji', 200, '핸드드립', 2)],
    steps: [{ at: at(13, '12:10'), text: '고객 요청으로 취소하고 32,000원을 환불했어요' }],
  }),
  seed({
    id: '20414',
    day: 12,
    time: '22:09',
    status: 'done',
    name: '정유진',
    phone: '010-****-4821',
    address: '서울 마포구 성미산로 31길 8, 302호',
    request: '문 앞에 놓아 주세요',
    items: [item('huila', 200, '핸드드립')],
    carrier: 'CJ대한통운',
    tracking: '581422776204',
    steps: [
      { at: at(13, '08:30'), text: '준비를 시작했어요' },
      { at: at(13, '14:47'), text: '보냈어요 · CJ대한통운 581422776204' },
      { at: at(14, '15:58'), text: '배송이 끝났어요' },
    ],
  }),
  seed({
    id: '20413',
    day: 12,
    time: '10:27',
    status: 'cancelled',
    name: '신우람',
    phone: '010-****-9302',
    address: '충북 청주시 흥덕구 풍산로 150, 201동 1801호',
    items: [item('decaf', 500, '홀빈')],
    memo: '디카페인 생두가 다 떨어져서 전화로 안내함',
    steps: [{ at: at(12, '13:45'), text: '재고가 없어 취소하고 34,500원을 환불했어요' }],
  }),
];

export const shippingFee = { fee: 3000, freeFrom: 30000 };

export interface Totals {
  items: number;
  shipping: number;
  discount: number;
  paid: number;
}

export const totalsOf = (order: Order, beans: Bean[], policy = shippingFee): Totals => {
  const items = order.items.reduce((sum, line) => {
    const bean = beans.find((candidate) => candidate.id === line.beanId);
    return bean ? sum + priceOf(bean, line.size) * line.quantity : sum;
  }, 0);
  const shipping = items >= policy.freeFrom ? 0 : policy.fee;
  return { items, shipping, discount: order.discount, paid: items + shipping - order.discount };
};

/** Picks 을 or 를 after a number, by how its last digit is read aloud. */
export const eul = (digits: string) => `${digits}${'013678'.includes(digits.slice(-1)) ? '을' : '를'}`;

export const won = (value: number) => `${value.toLocaleString('ko-KR')}원`;

/** 1180 → "1.2kg". Rounded up to 100g, because a roast that comes up short cannot be topped up. */
export const kg = (grams: number) => `${Number((Math.ceil(grams / 100) / 10).toFixed(1))}kg`;

export const roundUp100 = (grams: number) => Math.ceil(grams / 100) * 100;

export const isOpen = (order: Order) => order.status === 'paid' || order.status === 'preparing';

/** "오늘", "어제", or "3일째" for an order that has not gone out yet. */
export const waitingLabel = (order: Order) => {
  const days = today.day - order.day;
  if (days === 0) return '오늘';
  if (days === 1) return '어제';
  return `${days + 1}일째`;
};

export const isLate = (order: Order) => isOpen(order) && today.day - order.day >= 2;

export interface RoastLine {
  bean: Bean;
  roasted: number;
  green: number;
  /** Green beans missing for this roast, in grams. 0 when there is enough. */
  short: number;
  orders: number;
}

/** What has to be roasted for every order that has not shipped, and whether the green stock covers it. */
export const roastPlan = (orders: Order[], beans: Bean[]): RoastLine[] =>
  beans
    .map((bean) => {
      const lines = orders.filter(isOpen).flatMap((order) => order.items.filter((line) => line.beanId === bean.id));
      const roasted = lines.reduce((sum, line) => sum + line.size * line.quantity, 0);
      const green = roundUp100(greenFor(roasted));
      const count = orders.filter(isOpen).filter((order) => order.items.some((line) => line.beanId === bean.id)).length;
      return { bean, roasted, green, short: Math.max(0, green - bean.greenGrams), orders: count };
    })
    .filter((line) => line.roasted > 0);

export const describeItems = (order: Order, beans: Bean[]) => {
  const [first, ...rest] = order.items;
  if (!first) return '';
  const bean = beans.find((candidate) => candidate.id === first.beanId);
  const head = `${bean?.name ?? first.beanId} ${sizeLabel(first.size)}${first.quantity > 1 ? ` ${first.quantity}개` : ''}`;
  return rest.length > 0 ? `${head} 외 ${rest.length}종` : head;
};

export type MemberRole = 'owner' | 'staff';

export interface Member {
  id: number;
  name: string;
  email: string;
  role: MemberRole;
}

export const memberRoleLabel: Record<MemberRole, string> = { owner: '대표', staff: '직원' };

export const initialMembers: Member[] = [
  { id: 1, name: '모지후', email: 'jihu@bamgol.example', role: 'owner' },
  { id: 2, name: '표다은', email: 'daeun@bamgol.example', role: 'staff' },
];
