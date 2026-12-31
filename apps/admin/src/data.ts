// Everything here is made up for the sample. No real people, shops or orders.

export type OrderStatus = 'paid' | 'shipping' | 'done' | 'cancelled';

export interface Order {
  id: string;
  customer: string;
  product: string;
  amount: number;
  status: OrderStatus;
  date: string;
}

export const orderStatusLabel: Record<OrderStatus, string> = {
  paid: '결제 완료',
  shipping: '배송 중',
  done: '배송 완료',
  cancelled: '취소',
};

export const orderStatusColor = {
  paid: 'blue',
  shipping: 'orange',
  done: 'green',
  cancelled: 'grey',
} as const satisfies Record<OrderStatus, string>;

const customers = ['김하나', '이두리', '박세나', '최네오', '정다온', '한여름', '윤가을', '오겨울'];
const products = ['무선 키보드', '모니터 받침대', '노트북 파우치', 'USB-C 허브', '데스크 매트', '기계식 마우스'];
const statuses: OrderStatus[] = ['paid', 'shipping', 'done', 'done', 'cancelled', 'shipping', 'done', 'paid'];

export const initialOrders: Order[] = Array.from({ length: 24 }, (_, i) => ({
  id: `A-${1024 - i}`,
  customer: customers[i % customers.length] as string,
  product: products[(i * 5) % products.length] as string,
  amount: 12000 + ((i * 7919) % 23) * 4500,
  status: statuses[i % statuses.length] as OrderStatus,
  date: `12.${String(30 - Math.floor(i / 2)).padStart(2, '0')}`,
}));

export type MemberRole = 'owner' | 'manager' | 'viewer';

export interface Member {
  id: number;
  name: string;
  email: string;
  role: MemberRole;
  active: boolean;
}

export const memberRoleLabel: Record<MemberRole, string> = { owner: '소유자', manager: '관리자', viewer: '보기 전용' };

export const initialMembers: Member[] = [
  { id: 1, name: '김하나', email: 'hana@example.com', role: 'owner', active: true },
  { id: 2, name: '이두리', email: 'duri@example.com', role: 'manager', active: true },
  { id: 3, name: '박세나', email: 'sena@example.com', role: 'manager', active: true },
  { id: 4, name: '최네오', email: 'neo@example.com', role: 'viewer', active: false },
];

export const weeklySales = [
  { day: '월', value: 1240000 },
  { day: '화', value: 980000 },
  { day: '수', value: 1530000 },
  { day: '목', value: 1320000 },
  { day: '금', value: 1870000 },
  { day: '토', value: 2140000 },
  { day: '일', value: 1690000 },
];

export const won = (value: number) => `${value.toLocaleString('ko-KR')}원`;
