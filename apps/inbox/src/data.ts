// Everything here is made up for the sample: the shop, the people, the phone numbers and the messages.

/** The sample is frozen at one moment so "5분 전" and "어제" always say the same thing. */
export const now = new Date(2026, 10, 18, 14, 20).getTime();

const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;

/** A moment in the sample's month, from a day of the month and a clock time. */
const at = (day: number, time: string) => {
  const [hours = 0, minutes = 0] = time.split(':').map(Number);
  return new Date(2026, 10, day, hours, minutes).getTime();
};

export interface Staff {
  id: string;
  name: string;
  role: string;
}

export const staff: Staff[] = [
  { id: 'seoyun', name: '한서윤', role: '접수' },
  { id: 'taemin', name: '오태민', role: '정비' },
  { id: 'jiho', name: '문지호', role: '정비' },
];

/** The person using this screen. */
export const me = staff[0] as Staff;

export const staffName = (id: string | null) => staff.find((person) => person.id === id)?.name ?? '담당 없음';

export type Channel = 'sms' | 'web';

export const channelLabel: Record<Channel, string> = { sms: '문자', web: '웹 문의' };

export interface Customer {
  id: string;
  name: string;
  /** Already masked; the full number never reaches this screen. */
  phone: string;
  visits: number;
  /** Year and month of the first visit, or nothing for someone who has only written. */
  since?: string;
  /** Staff-only note about the person, kept across conversations. */
  memo: string;
}

export type JobStatus = 'received' | 'diagnosing' | 'repairing' | 'ready' | 'done';

export const jobStatusLabel: Record<JobStatus, string> = {
  received: '접수',
  diagnosing: '점검 중',
  repairing: '수리 중',
  ready: '찾아가기 대기',
  done: '완료',
};

export interface JobLine {
  name: string;
  price: number;
}

export interface Job {
  id: string;
  customerId: string;
  bike: string;
  symptom: string;
  status: JobStatus;
  receivedOn: string;
  mechanicId: string;
  /** Parts and labour. Empty until the bike has been looked at. */
  lines: JobLine[];
}

/** Nothing to show until the bike has been looked at; 0원 is a real amount (warranty work). */
export const estimateOf = (job: Job) =>
  job.lines.length === 0 ? null : job.lines.reduce((sum, line) => sum + line.price, 0);

export type MessageKind = 'customer' | 'staff' | 'note' | 'event';

export interface Message {
  id: string;
  /** `note` is only for staff. `event` is a line the screen writes itself, such as a change of assignee. */
  kind: MessageKind;
  at: number;
  text: string;
  authorId?: string;
  /** What the customer attached, as words. The sample has no files. */
  attachment?: string;
}

export type ConversationStatus = 'open' | 'resolved';

export interface Conversation {
  id: string;
  customerId: string;
  channel: Channel;
  status: ConversationStatus;
  assigneeId: string | null;
  unread: boolean;
  messages: Message[];
}

let seedCount = 0;
const message = (kind: MessageKind, day: number, time: string, text: string, rest: Partial<Message> = {}): Message => ({
  id: `s${++seedCount}`,
  kind,
  at: at(day, time),
  text,
  ...rest,
});

const c = (day: number, time: string, text: string, attachment?: string) =>
  message('customer', day, time, text, { attachment });
const s = (day: number, time: string, authorId: string, text: string) =>
  message('staff', day, time, text, { authorId });
const n = (day: number, time: string, authorId: string, text: string) => message('note', day, time, text, { authorId });

export const initialCustomers: Customer[] = [
  {
    id: 'u01',
    name: '윤재희',
    phone: '010-****-4821',
    visits: 7,
    since: '2024.05',
    memo: '퇴근길에 들러요. 7시 이후 방문이 많아요.',
  },
  { id: 'u02', name: '알렉산드라 콘스탄티노풀로스-김', phone: '010-****-0392', visits: 1, since: '2026.11', memo: '' },
  { id: 'u03', name: '박도현', phone: '010-****-7715', visits: 3, since: '2025.08', memo: '' },
  {
    id: 'u04',
    name: '서미래',
    phone: '010-****-2260',
    visits: 12,
    since: '2023.03',
    memo: '대회 전에 정비를 맡겨요. 일정을 먼저 물어봐 주세요.',
  },
  { id: 'u05', name: '강한결', phone: '010-****-9034', visits: 0, memo: '' },
  { id: 'u06', name: '이소정', phone: '010-****-1187', visits: 2, since: '2026.04', memo: '' },
  {
    id: 'u07',
    name: '최우진',
    phone: '010-****-5608',
    visits: 4,
    since: '2025.02',
    memo: '보증 기간이 2027.02까지예요.',
  },
  { id: 'u08', name: '정하늘', phone: '010-****-3349', visits: 5, since: '2024.09', memo: '' },
  { id: 'u09', name: '임수아', phone: '010-****-6672', visits: 0, memo: '' },
  { id: 'u10', name: '한지우', phone: '010-****-8120', visits: 1, since: '2026.11', memo: '' },
  { id: 'u11', name: '오승민', phone: '010-****-4477', visits: 2, since: '2026.06', memo: '' },
  { id: 'u12', name: '배나연', phone: '010-****-9951', visits: 6, since: '2024.01', memo: '' },
  {
    id: 'u13',
    name: '남궁민서',
    phone: '010-****-2083',
    visits: 3,
    since: '2025.05',
    memo: '아이 자전거 두 대를 같이 봐요.',
  },
  { id: 'u14', name: '류태오', phone: '010-****-7346', visits: 9, since: '2023.10', memo: '' },
];

export const jobs: Job[] = [
  {
    id: 'R-1118-03',
    customerId: 'u01',
    bike: '트렉 도마니 AL 2',
    symptom: '뒷변속기가 튀어요',
    status: 'repairing',
    receivedOn: '11.16',
    mechanicId: 'taemin',
    lines: [
      { name: '변속 케이블 교체', price: 18000 },
      { name: '행어 교정', price: 20000 },
      { name: '공임', price: 30000 },
    ],
  },
  {
    id: 'R-1118-07',
    customerId: 'u02',
    bike: '브롬톤 C라인 익스플로어',
    symptom: '뒷바퀴 펑크가 반복돼요',
    status: 'received',
    receivedOn: '11.18',
    mechanicId: 'jiho',
    lines: [],
  },
  {
    id: 'R-1117-02',
    customerId: 'u03',
    bike: '자이언트 에스케이프 3',
    symptom: '브레이크 소음',
    status: 'diagnosing',
    receivedOn: '11.17',
    mechanicId: 'taemin',
    lines: [{ name: '점검', price: 12000 }],
  },
  {
    id: 'R-1114-05',
    customerId: 'u04',
    bike: '스페셜라이즈드 알레 스포츠',
    symptom: '앞 변속 때 체인이 빠져요',
    status: 'repairing',
    receivedOn: '11.14',
    mechanicId: 'jiho',
    lines: [
      { name: '체인 교체', price: 42000 },
      { name: '앞 체인링 교체', price: 68000 },
      { name: '공임', price: 35000 },
    ],
  },
  {
    id: 'R-1109-01',
    customerId: 'u06',
    bike: '삼천리 레스포 하운드',
    symptom: '안장 높이 조절, 기본 점검',
    status: 'done',
    receivedOn: '11.09',
    mechanicId: 'taemin',
    lines: [
      { name: '기본 점검', price: 25000 },
      { name: '시트 클램프 교체', price: 10000 },
    ],
  },
  {
    id: 'R-1115-04',
    customerId: 'u07',
    bike: '메리다 스컬트라 400',
    symptom: '프리허브 소음',
    status: 'ready',
    receivedOn: '11.15',
    mechanicId: 'jiho',
    lines: [{ name: '프리허브 교체(보증)', price: 0 }],
  },
  {
    id: 'R-1116-06',
    customerId: 'u08',
    bike: '캐니언 그레일 7',
    symptom: '브레이크 레버가 깊이 들어가요',
    status: 'repairing',
    receivedOn: '11.16',
    mechanicId: 'taemin',
    lines: [
      { name: '유압 브레이크 블리딩(앞뒤)', price: 80000 },
      { name: '브레이크 패드 2조', price: 52500 },
      { name: '로터 교체', price: 80000 },
    ],
  },
  {
    id: 'R-1117-08',
    customerId: 'u10',
    bike: '삼천리 팬텀 Q',
    symptom: '모터에서 갈리는 소리',
    status: 'diagnosing',
    receivedOn: '11.17',
    mechanicId: 'jiho',
    lines: [],
  },
  {
    id: 'R-1110-02',
    customerId: 'u12',
    bike: '알톤 로드마스터',
    symptom: '앞바퀴 튜브 교체',
    status: 'done',
    receivedOn: '11.10',
    mechanicId: 'taemin',
    lines: [
      { name: '튜브', price: 8000 },
      { name: '공임', price: 10000 },
    ],
  },
  {
    id: 'R-1116-09',
    customerId: 'u13',
    bike: '자이언트 ARX 20',
    symptom: '핸들이 돌아가요, 보조 바퀴 분리',
    status: 'repairing',
    receivedOn: '11.16',
    mechanicId: 'jiho',
    lines: [
      { name: '스템 교체', price: 39000 },
      { name: '브레이크 조정(2대)', price: 30000 },
      { name: '공임', price: 20000 },
    ],
  },
  {
    id: 'R-1118-10',
    customerId: 'u14',
    bike: '서벨로 칼레도니아',
    symptom: '시즌 오프 전체 정비',
    status: 'received',
    receivedOn: '11.18',
    mechanicId: 'taemin',
    lines: [],
  },
  {
    id: 'R-0921-04',
    customerId: 'u14',
    bike: '서벨로 칼레도니아',
    symptom: '바테이프 교체',
    status: 'done',
    receivedOn: '9.21',
    mechanicId: 'taemin',
    lines: [
      { name: '바테이프', price: 34000 },
      { name: '공임', price: 20000 },
    ],
  },
];

export const initialConversations: Conversation[] = [
  {
    id: '3041',
    customerId: 'u01',
    channel: 'sms',
    status: 'open',
    assigneeId: 'seoyun',
    unread: true,
    messages: [
      c(16, '18:42', '변속할 때 뒤에서 자꾸 튀는데 이번 주 안에 볼 수 있을까요?'),
      s(16, '18:50', 'seoyun', '네, 내일 오전에 맡기시면 수요일까지 끝낼 수 있어요.'),
      c(17, '09:15', '방금 맡기고 왔어요. 잘 부탁드려요.'),
      n(17, '11:30', 'taemin', '행어가 휘었어요. 케이블도 같이 갈아야 해요. 견적 68,000원.'),
      s(
        17,
        '11:42',
        'seoyun',
        '행어가 휘어서 교정하고 변속 케이블을 교체해야 해요. 견적은 68,000원이에요. 진행할까요?',
      ),
      c(17, '11:58', '네 진행해 주세요'),
      c(18, '14:05', '오늘 저녁에 찾으러 가도 될까요? 7시쯤 도착할 것 같아요.'),
    ],
  },
  {
    id: '3040',
    customerId: 'u02',
    channel: 'web',
    status: 'open',
    assigneeId: null,
    unread: true,
    messages: [
      c(
        18,
        '13:48',
        '브롬톤 뒷바퀴가 한 달 사이에 세 번 펑크 났어요. 튜브만 바꿔서는 해결이 안 되는 것 같은데, 림 테이프나 타이어까지 같이 봐 주실 수 있나요? 오늘 오후에 맡길 수 있어요.',
      ),
    ],
  },
  {
    id: '3039',
    customerId: 'u08',
    channel: 'sms',
    status: 'open',
    assigneeId: 'taemin',
    unread: true,
    messages: [
      c(16, '10:20', '브레이크 레버가 핸들에 닿을 만큼 들어가요'),
      s(16, '10:31', 'taemin', '오일에 공기가 들어간 것 같아요. 가져오시면 바로 점검할게요.'),
      s(
        17,
        '16:05',
        'taemin',
        '앞뒤 블리딩을 하고 패드와 뒤 로터를 교체해야 해요. 견적은 212,500원이에요. 로터는 마모 한계를 넘었어요.',
      ),
      c(18, '12:52', '로터는 꼭 바꿔야 하나요? 패드만 하면 얼마예요?'),
    ],
  },
  {
    id: '3038',
    customerId: 'u14',
    channel: 'web',
    status: 'open',
    assigneeId: 'seoyun',
    unread: true,
    messages: [
      c(18, '09:31', '시즌 끝나서 전체 정비 맡기려고요. 이번 주 토요일 오전에 가져가도 되나요?'),
      c(18, '09:33', '지난번에 감은 바테이프는 그대로 두셔도 돼요.'),
    ],
  },
  {
    id: '3037',
    customerId: 'u03',
    channel: 'sms',
    status: 'open',
    assigneeId: 'taemin',
    unread: false,
    messages: [
      c(17, '15:10', '브레이크 잡을 때 끼익 소리가 심해요.'),
      s(17, '15:22', 'taemin', '패드에 기름이 묻었을 수 있어요. 점검비는 12,000원이고 30분쯤 걸려요.'),
      c(17, '17:40', '맡기고 갑니다'),
      s(18, '11:15', 'taemin', '림과 패드를 닦고 각도를 다시 맞췄어요. 내일 오전에 한 번 더 확인하고 연락드릴게요.'),
    ],
  },
  {
    id: '3036',
    customerId: 'u04',
    channel: 'web',
    status: 'open',
    assigneeId: 'jiho',
    unread: true,
    messages: [
      c(14, '10:02', '앞 변속을 큰 쪽으로 올릴 때 체인이 바깥으로 빠져요. 사진 보내요.', '사진 2장'),
      s(14, '10:20', 'jiho', '사진 잘 받았어요. 체인링 이가 많이 닳아 보여요. 가져오시면 체인 늘어남도 같이 잴게요.'),
      c(14, '13:35', '방금 맡겼어요. 22일에 대회가 있어서 그 전에 꼭 필요해요.'),
      n(14, '14:10', 'jiho', '22일 대회. 20일까지 끝내야 해요. 체인 0.75 넘었고 큰 체인링 교체 필요.'),
      s(14, '14:30', 'jiho', '체인이 한계를 넘게 늘어났고 큰 체인링도 교체해야 해요. 견적은 145,000원이에요.'),
      c(14, '14:41', '생각보다 많이 나오네요. 체인만 바꾸면 안 될까요?'),
      s(
        14,
        '14:55',
        'jiho',
        '체인만 바꾸면 닳은 체인링과 맞지 않아서 힘을 줄 때 튈 수 있어요. 대회를 앞두고 있어서 같이 바꾸시길 권해요.',
      ),
      c(14, '15:08', '알겠습니다. 같이 해 주세요.'),
      s(15, '11:00', 'jiho', '체인링을 주문했어요. 17일에 도착해요.'),
      c(17, '19:12', '부품은 도착했나요?'),
      s(17, '19:30', 'jiho', '오늘 오후에 도착했어요. 내일 작업해서 19일에 찾아가실 수 있게 할게요.'),
      c(18, '11:47', '19일 몇 시부터 찾을 수 있을까요? 퇴근하고 가면 8시 반쯤이라서요.'),
    ],
  },
  {
    id: '3035',
    customerId: 'u10',
    channel: 'sms',
    status: 'open',
    assigneeId: 'seoyun',
    unread: false,
    messages: [
      c(17, '13:05', '전기자전거도 수리하시나요? 모터 쪽에서 갈리는 소리가 나요'),
      s(17, '13:12', 'seoyun', '네, 봐 드려요. 모터를 열어야 할 수 있어서 이틀쯤 맡기셔야 해요.'),
      c(17, '16:48', '맡겼습니다. 배터리는 빼서 가져왔어요.'),
      n(17, '17:20', 'seoyun', '배터리 없이 입고. 시운전하려면 고객에게 배터리를 받아야 해요.'),
      s(18, '10:40', 'seoyun', '점검을 시작했어요. 시운전 때 배터리가 필요한데 내일 가져다주실 수 있을까요?'),
    ],
  },
  {
    id: '3034',
    customerId: 'u13',
    channel: 'sms',
    status: 'open',
    assigneeId: 'jiho',
    unread: false,
    messages: [
      c(16, '11:25', '아이 자전거 핸들이 혼자 돌아가요. 그리고 둘째 것은 보조 바퀴를 떼고 싶어요.'),
      s(16, '11:40', 'jiho', '두 대 모두 가져오세요. 핸들은 스템을 봐야 하고 보조 바퀴는 그 자리에서 뗄 수 있어요.'),
      s(17, '15:30', 'jiho', '스템 볼트 자리가 뭉개져서 교체해야 해요. 두 대 브레이크 조정까지 해서 89,000원이에요.'),
      c(17, '15:52', '네 해주세요~'),
      s(18, '09:50', 'jiho', '스템을 교체했어요. 브레이크 조정을 마치면 오늘 중으로 연락드릴게요.'),
    ],
  },
  {
    id: '3033',
    customerId: 'u05',
    channel: 'sms',
    status: 'open',
    assigneeId: null,
    unread: false,
    messages: [c(17, '11:02', '휠 트루잉 가격이 어떻게 되나요? 앞뒤 둘 다요. 당일에 되는지도 궁금합니다.')],
  },
  {
    id: '3032',
    customerId: 'u07',
    channel: 'web',
    status: 'open',
    assigneeId: 'seoyun',
    unread: false,
    messages: [
      c(15, '12:10', '뒷바퀴에서 페달을 멈추면 드르륵 소리가 커졌어요. 작년 2월에 거기서 샀어요.'),
      s(15, '12:25', 'seoyun', '보증 기간 안이에요. 가져오시면 프리허브를 확인할게요.'),
      s(
        17,
        '17:05',
        'seoyun',
        '프리허브를 보증으로 교체했어요. 비용은 없어요. 평일 10시~20시, 토요일 10시~17시에 찾아가실 수 있어요.',
      ),
    ],
  },
  {
    id: '3031',
    customerId: 'u11',
    channel: 'sms',
    status: 'open',
    assigneeId: 'taemin',
    unread: false,
    messages: [
      c(15, '16:30', '타이어 28c에서 32c로 바꿀 수 있나요'),
      s(15, '16:44', 'taemin', '프레임 여유를 봐야 해요. 자전거 모델명을 알려 주시겠어요?'),
    ],
  },
  {
    id: '3030',
    customerId: 'u06',
    channel: 'sms',
    status: 'resolved',
    assigneeId: 'seoyun',
    unread: false,
    messages: [
      c(9, '10:12', '안장이 자꾸 내려가요. 기본 점검도 같이 받고 싶어요.'),
      s(9, '10:20', 'seoyun', '오늘 맡기시면 내일 찾아가실 수 있어요. 기본 점검은 25,000원이에요.'),
      s(10, '15:02', 'seoyun', '시트 클램프를 교체했어요. 35,000원이에요. 찾으러 오세요.'),
      c(10, '18:31', '찾아갑니다 감사합니다'),
    ],
  },
  {
    id: '3029',
    customerId: 'u12',
    channel: 'web',
    status: 'resolved',
    assigneeId: 'seoyun',
    unread: false,
    messages: [
      c(10, '08:50', '출근길에 앞바퀴 펑크 났어요. 오늘 저녁에 찾을 수 있을까요?'),
      s(10, '10:05', 'seoyun', '네, 오후 5시까지 끝낼게요. 튜브 교체는 18,000원이에요.'),
      s(10, '16:40', 'seoyun', '교체했어요. 8시까지 열어요.'),
    ],
  },
  {
    id: '3028',
    customerId: 'u09',
    channel: 'web',
    status: 'resolved',
    assigneeId: 'jiho',
    unread: false,
    messages: [
      c(8, '20:14', '일요일에도 여나요?'),
      s(9, '10:03', 'jiho', '일요일과 공휴일은 쉬어요. 평일 10시~20시, 토요일 10시~17시에 열어요.'),
    ],
  },
];

/** Messages staff send often. `{name}` becomes the customer's name. */
export const savedReplies = [
  {
    title: '찾아가기 안내',
    text: '{name} 님, 수리가 끝났어요. 평일 10시~20시, 토요일 10시~17시에 찾아가실 수 있어요.',
  },
  {
    title: '견적 안내',
    text: '점검한 뒤에 견적을 보내 드릴게요. 동의하시기 전에는 수리를 시작하지 않아요.',
  },
  { title: '부품 대기', text: '부품을 주문했어요. 보통 2~3일 걸려요. 도착하면 바로 알려 드릴게요.' },
  { title: '영업시간', text: '평일 10시~20시, 토요일 10시~17시에 열어요. 일요일과 공휴일은 쉬어요.' },
];

/** The last thing said or noted; lines the screen wrote itself do not count. */
export const lastMessage = (conversation: Conversation) =>
  [...conversation.messages].reverse().find((item) => item.kind !== 'event');

/** The customer spoke last, so the shop owes an answer. Notes do not answer anyone. */
export const isWaiting = (conversation: Conversation) =>
  conversation.status === 'open' &&
  [...conversation.messages].reverse().find((item) => item.kind === 'customer' || item.kind === 'staff')?.kind ===
    'customer';

export type Progress = 'waiting' | 'answered' | 'resolved';

export const progressOf = (conversation: Conversation): Progress =>
  conversation.status === 'resolved' ? 'resolved' : isWaiting(conversation) ? 'waiting' : 'answered';

export const progressLabel: Record<Progress, string> = {
  waiting: '답변 대기',
  answered: '답변함',
  resolved: '해결됨',
};

/** The rail's views. `staff:<id>` and `unassigned` are the filters under the views. */
export type View = 'inbox' | 'mine' | 'waiting' | 'resolved' | 'unassigned' | `staff:${string}`;

export const inView = (conversation: Conversation, view: View) => {
  if (view === 'resolved') return conversation.status === 'resolved';
  if (conversation.status !== 'open') return false;
  if (view === 'inbox') return true;
  if (view === 'mine') return conversation.assigneeId === me.id;
  if (view === 'waiting') return isWaiting(conversation);
  if (view === 'unassigned') return conversation.assigneeId === null;
  return conversation.assigneeId === view.slice('staff:'.length);
};

export const viewLabel = (view: View) =>
  view === 'inbox'
    ? '받은 문의'
    : view === 'mine'
      ? '내 담당'
      : view === 'waiting'
        ? '답변 대기'
        : view === 'resolved'
          ? '해결됨'
          : view === 'unassigned'
            ? '담당 없음'
            : staffName(view.slice('staff:'.length));

/** Newest activity first. */
export const byRecent = (a: Conversation, b: Conversation) => (lastMessage(b)?.at ?? 0) - (lastMessage(a)?.at ?? 0);

const startOfDay = (time: number) => {
  const date = new Date(time);
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
};

const daysAgo = (time: number) => Math.round((startOfDay(now) - startOfDay(time)) / DAY);

/** For the list: short, and coarser the older it is. */
export const relativeTime = (time: number) => {
  const minutes = Math.floor((now - time) / MINUTE);
  if (minutes < 1) return '방금';
  if (minutes < 60) return `${minutes}분 전`;
  const days = daysAgo(time);
  if (days === 0) return `${Math.floor(minutes / 60)}시간 전`;
  if (days === 1) return '어제';
  const date = new Date(time);
  return `${date.getMonth() + 1}.${date.getDate()}`;
};

/** How long the customer has been waiting, once it is long enough to matter. */
export const waitedLabel = (conversation: Conversation) => {
  const last = lastMessage(conversation);
  if (!last || !isWaiting(conversation)) return null;
  const hours = Math.floor((now - last.at) / (60 * MINUTE));
  return hours >= 24 ? `${Math.floor(hours / 24)}일째 답이 없어요` : null;
};

export const clockTime = (time: number) => {
  const date = new Date(time);
  const hours = date.getHours();
  return `${hours < 12 ? '오전' : '오후'} ${hours % 12 || 12}:${String(date.getMinutes()).padStart(2, '0')}`;
};

const weekdays = ['일', '월', '화', '수', '목', '금', '토'];

/** The thread's day separators. */
export const dayLabel = (time: number) => {
  const days = daysAgo(time);
  if (days <= 0) return '오늘';
  if (days === 1) return '어제';
  const date = new Date(time);
  return `${date.getMonth() + 1}월 ${date.getDate()}일 ${weekdays[date.getDay()]}요일`;
};

export const sameDay = (a: number, b: number) => startOfDay(a) === startOfDay(b);

export const won = (amount: number) => `${amount.toLocaleString('ko-KR')}원`;
