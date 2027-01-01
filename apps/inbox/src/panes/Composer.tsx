import { Button, Popover, SegmentedControl, Text, TextArea } from '@jspiner/self-hosted-ui';
import { useId, useRef, useState } from 'react';
import { type Channel, type Customer, channelLabel, savedReplies } from '../data';

export type ComposerMode = 'reply' | 'note';

const modes = [
  { value: 'reply', label: '답장' },
  { value: 'note', label: '메모' },
] as const;

const shortcut = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘' : 'Ctrl';

/**
 * Where a reply or a staff note is written. The draft lives in the thread, because the thread's
 * header needs to know whether something is being typed.
 */
export function Composer({
  customer,
  channel,
  draft,
  onDraftChange,
  mode,
  onModeChange,
  primary,
  onSend,
}: {
  customer: Customer;
  channel: Channel;
  draft: string;
  onDraftChange: (draft: string) => void;
  mode: ComposerMode;
  onModeChange: (mode: ComposerMode) => void;
  /** Whether sending is the screen's main action right now. */
  primary: boolean;
  onSend: (text: string) => void;
}) {
  const [error, setError] = useState<string>();
  const [picking, setPicking] = useState(false);
  const field = useRef<HTMLTextAreaElement>(null);
  const errorId = useId();

  const submit = (event: { preventDefault: () => void }) => {
    event.preventDefault();
    if (draft === '') return;
    const text = draft.trim();
    // Spaces and line breaks alone would reach the customer as an empty message.
    if (text === '') {
      setError('공백만 있어서 보내지 않았어요. 내용을 적어 주세요.');
      field.current?.focus();
      return;
    }
    onSend(text);
    onDraftChange('');
    setError(undefined);
  };

  const insert = (text: string) => {
    const filled = text.replace('{name}', customer.name);
    onDraftChange(draft.trim() === '' ? filled : `${draft.trimEnd()}\n${filled}`);
    setError(undefined);
    setPicking(false);
    field.current?.focus();
  };

  return (
    <form className="inbox-composer" onSubmit={submit} noValidate>
      <TextArea
        ref={field}
        className="inbox-composer-field"
        aria-label={mode === 'reply' ? `${customer.name} 님에게 보낼 답장` : '직원 메모'}
        aria-describedby={error ? errorId : undefined}
        invalid={error !== undefined}
        autoGrow
        rows={2}
        placeholder={mode === 'reply' ? `${channelLabel[channel]}로 답장 쓰기` : '직원끼리 볼 메모 쓰기'}
        value={draft}
        onChange={(event) => {
          onDraftChange(event.target.value);
          setError(undefined);
        }}
        onKeyDown={(event) => {
          if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) submit(event);
        }}
      />
      {error && (
        <Text as="p" id={errorId} role="alert" level="st10" color="negative">
          {error}
        </Text>
      )}
      <div className="inbox-composer-bar">
        <SegmentedControl
          aria-label="쓰는 글의 종류"
          size="sm"
          items={modes}
          value={mode}
          onValueChange={onModeChange}
        />
        <Popover.Root open={picking} onOpenChange={setPicking}>
          <Popover.Trigger render={<Button size="sm" variant="weak" color="neutral" />}>저장된 답변</Popover.Trigger>
          <Popover.Content side="top" align="start" title="저장된 답변" className="inbox-saved">
            <ul>
              {savedReplies.map((reply) => (
                <li key={reply.title}>
                  <button type="button" onClick={() => insert(reply.text)}>
                    <span className="inbox-saved-title">{reply.title}</span>
                    <span className="inbox-saved-text">{reply.text.replace('{name}', customer.name)}</span>
                  </button>
                </li>
              ))}
            </ul>
          </Popover.Content>
        </Popover.Root>
        <span className="inbox-composer-hint">
          {mode === 'note' ? '고객에게 보내지 않아요' : `${shortcut}+Enter로 보내요`}
        </span>
        <Button size="sm" type="submit" variant={primary ? 'fill' : 'outline'} disabled={draft === ''}>
          {mode === 'reply' ? '보내기' : '메모 남기기'}
        </Button>
      </div>
    </form>
  );
}
