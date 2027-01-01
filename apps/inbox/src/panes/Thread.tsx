import { Button, ConfirmDialog, IconButton, Menu, Skeleton, Text, Tooltip, useToast } from '@jspiner/self-hosted-ui';
import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  type Conversation,
  type Customer,
  channelLabel,
  clockTime,
  dayLabel,
  type Message,
  progressOf,
  sameDay,
  staff,
  staffName,
} from '../data';
import {
  BackIcon,
  CheckIcon,
  ChevronDownIcon,
  ClipIcon,
  DotsIcon,
  media,
  PanelIcon,
  ProgressBadge,
  useMedia,
} from '../parts';
import { close } from '../route';
import { useStore } from '../store';
import { Composer, type ComposerMode } from './Composer';

const MINUTE = 60_000;

/** Messages from one person within a few minutes share one line of name and time. */
const continues = (message: Message, next: Message | undefined) =>
  next !== undefined &&
  next.kind === message.kind &&
  next.authorId === message.authorId &&
  sameDay(next.at, message.at) &&
  next.at - message.at < 5 * MINUTE;

export function Thread({
  conversation,
  customer,
  detailOpen,
  onToggleDetail,
}: {
  conversation: Conversation;
  customer: Customer;
  detailOpen: boolean;
  onToggleDetail: () => void;
}) {
  const toast = useToast();
  const { send, assign, resolve, reopen, undoResolve, markRead, markUnread, reportSpam } = useStore();
  const split = useMedia(media.split);
  const { id, messages } = conversation;

  const [loading, setLoading] = useState(true);
  const [draft, setDraft] = useState('');
  const [mode, setMode] = useState<ComposerMode>('reply');
  const [reporting, setReporting] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);

  // Stands in for fetching the thread. This component is keyed by conversation, so it runs once per switch.
  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 300);
    return () => window.clearTimeout(timer);
  }, []);

  // Opening a conversation reads it. Only on opening, so "안 읽음으로 표시" holds while it stays open.
  // biome-ignore lint/correctness/useExhaustiveDependencies: markRead is a new function after every change to the store
  useEffect(() => markRead(id), [id]);

  // The newest message is at the bottom, so that is where the thread opens and where it stays after sending.
  // biome-ignore lint/correctness/useExhaustiveDependencies: scrolls when the thread appears or grows
  useLayoutEffect(() => {
    const element = scroller.current;
    if (element) element.scrollTop = element.scrollHeight;
  }, [loading, messages.length]);

  const progress = progressOf(conversation);
  const resolved = conversation.status === 'resolved';
  // One filled button: sending while there is something to answer or something typed, otherwise closing the conversation.
  const sendIsNext = resolved || progress === 'waiting' || draft !== '';

  const markResolved = () => {
    resolve(id);
    const shown = { id: '' };
    shown.id = toast.show({
      title: (
        <span className="inbox-toast">
          해결로 표시했어요
          <button
            type="button"
            onClick={() => {
              undoResolve(id);
              toast.close(shown.id);
            }}
          >
            되돌리기
          </button>
        </span>
      ),
      duration: 6000,
    });
  };

  return (
    <div className="inbox-thread">
      <header className="inbox-thread-head">
        <IconButton size="sm" aria-label="목록으로" className="inbox-back" onClick={close}>
          <BackIcon />
        </IconButton>
        <div className="inbox-thread-title">
          <Text as="h1" level="t6" weight="semibold" color="strong" truncate>
            {customer.name}
          </Text>
          <Text level="st10" color="alternative" className="inbox-thread-channel">
            {channelLabel[conversation.channel]}
          </Text>
          <ProgressBadge progress={progress} />
        </div>
        <div className="inbox-actions">
          <Menu.Root>
            <Menu.Trigger
              render={<Button size="sm" variant="outline" trailing={<ChevronDownIcon />} />}
              aria-label={`담당자: ${staffName(conversation.assigneeId)}`}
            >
              {staffName(conversation.assigneeId)}
            </Menu.Trigger>
            <Menu.Content align="end">
              <Menu.Group>
                <Menu.GroupLabel>담당자</Menu.GroupLabel>
                {staff.map((person) => (
                  <Menu.Item
                    key={person.id}
                    onClick={() => person.id !== conversation.assigneeId && assign(id, person.id)}
                  >
                    <span className="inbox-menu-label">{person.name}</span>
                    {person.id === conversation.assigneeId && <CheckIcon />}
                  </Menu.Item>
                ))}
              </Menu.Group>
              {conversation.assigneeId && (
                <>
                  <Menu.Separator />
                  <Menu.Item onClick={() => assign(id, null)}>담당 비우기</Menu.Item>
                </>
              )}
            </Menu.Content>
          </Menu.Root>
          {resolved ? (
            <Button size="sm" variant="outline" onClick={() => reopen(id)}>
              다시 열기
            </Button>
          ) : (
            <Button size="sm" variant={sendIsNext ? 'outline' : 'fill'} onClick={markResolved}>
              해결로 표시
            </Button>
          )}
          <Menu.Root>
            <Menu.Trigger render={<IconButton size="sm" aria-label="다른 작업" />}>
              <DotsIcon />
            </Menu.Trigger>
            <Menu.Content align="end">
              <Menu.Item
                disabled={conversation.unread}
                onClick={() => {
                  markUnread(id);
                  // On a small window the thread covers the list, so go back to where the mark shows.
                  if (!split) close();
                }}
              >
                안 읽음으로 표시
              </Menu.Item>
              <Menu.Separator />
              <Menu.Item tone="danger" onClick={() => setReporting(true)}>
                스팸으로 신고
              </Menu.Item>
            </Menu.Content>
          </Menu.Root>
          <Tooltip content={detailOpen ? '고객 정보 닫기' : '고객 정보 열기'} side="bottom">
            <IconButton size="sm" aria-label="고객 정보" aria-pressed={detailOpen} onClick={onToggleDetail}>
              <PanelIcon />
            </IconButton>
          </Tooltip>
        </div>
      </header>

      <div className="inbox-thread-scroll" ref={scroller}>
        {loading ? (
          <div className="inbox-messages" role="status" aria-label="대화를 불러오고 있어요">
            {[220, 300, 160, 260].map((width, index) => (
              <div key={width} className="inbox-message" data-kind={index % 2 ? 'staff' : 'customer'}>
                <Skeleton width={width} height={index === 1 ? 56 : 36} radius="var(--shu-radius-xl)" />
                <Skeleton variant="text" width={56} />
              </div>
            ))}
          </div>
        ) : (
          <ol className="inbox-messages">
            {messages.map((message, index) => {
              const previous = messages[index - 1];
              return (
                <Fragment key={message.id}>
                  {(!previous || !sameDay(previous.at, message.at)) && (
                    <li className="inbox-day">{dayLabel(message.at)}</li>
                  )}
                  {message.kind === 'event' ? (
                    <li className="inbox-event">
                      {message.text} · {clockTime(message.at)}
                    </li>
                  ) : (
                    <li
                      className="inbox-message"
                      data-kind={message.kind}
                      data-joined={previous && continues(previous, message) ? '' : undefined}
                    >
                      <div className="inbox-bubble">
                        {message.kind === 'note' && (
                          <span className="inbox-note-label">메모 · 고객에게 보이지 않아요</span>
                        )}
                        {message.text}
                        {message.attachment && (
                          <span className="inbox-attachment">
                            <ClipIcon />
                            {message.attachment}
                          </span>
                        )}
                      </div>
                      {!continues(message, messages[index + 1]) && (
                        <span className="inbox-meta">
                          {message.authorId ? `${staffName(message.authorId)} · ` : ''}
                          {clockTime(message.at)}
                        </span>
                      )}
                    </li>
                  )}
                </Fragment>
              );
            })}
          </ol>
        )}
      </div>

      <Composer
        customer={customer}
        channel={conversation.channel}
        draft={draft}
        onDraftChange={setDraft}
        mode={mode}
        onModeChange={setMode}
        primary={sendIsNext}
        onSend={(text) => send(id, mode === 'reply' ? 'staff' : 'note', text)}
      />

      <ConfirmDialog
        open={reporting}
        onOpenChange={setReporting}
        title={`${customer.name} 님의 문의를 스팸으로 신고할까요?`}
        description={`메시지 ${messages.filter((message) => message.kind !== 'event').length}개가 문의함에서 사라지고, 이 번호에서 오는 ${channelLabel[conversation.channel]}를 더 받지 않아요.`}
        confirmLabel="스팸으로 신고"
        cancelLabel="닫기"
        tone="danger"
        onConfirm={() => {
          reportSpam(id);
          toast.show({ title: `${customer.name} 님의 문의를 스팸으로 신고했어요` });
          close();
        }}
      />
    </div>
  );
}
