import { Button, Field, IconButton, Popover, Text, TextArea, TextButton, useToast } from '@jspiner/self-hosted-ui';
import { useState } from 'react';
import { type Channel, type Customer, channelLabel, estimateOf, type Job, jobs, staffName, won } from '../data';
import { CloseIcon, JobBadge } from '../parts';
import { useStore } from '../store';

/** One repair as a row. The whole row opens what the estimate is made of. */
function JobRow({ job }: { job: Job }) {
  const estimate = estimateOf(job);
  return (
    <Popover.Root>
      <Popover.Trigger className="inbox-job">
        <span className="inbox-job-line">
          <span className="inbox-job-bike">{job.bike}</span>
          <span className="inbox-job-amount">{estimate === null ? '견적 전' : won(estimate)}</span>
        </span>
        <span className="inbox-job-line">
          <span className="inbox-job-symptom">{job.symptom}</span>
          <JobBadge status={job.status} />
        </span>
      </Popover.Trigger>
      <Popover.Content side="left" align="start" title={job.bike} className="inbox-job-detail">
        <Text as="p" level="st10" color="alternative">
          {job.id} · {job.receivedOn} 접수 · 정비 {staffName(job.mechanicId)}
        </Text>
        {estimate === null ? (
          <Text as="p" level="t6" color="normal">
            점검을 마치면 견적이 나와요.
          </Text>
        ) : (
          <dl className="inbox-sum">
            {job.lines.map((line) => (
              <div key={line.name}>
                <dt>{line.name}</dt>
                <dd>{won(line.price)}</dd>
              </div>
            ))}
            <div className="inbox-sum-total">
              <dt>견적</dt>
              <dd>{won(estimate)}</dd>
            </div>
          </dl>
        )}
      </Popover.Content>
    </Popover.Root>
  );
}

/** Who the customer is and what the shop is doing for them, beside the conversation. */
export function Detail({ customer, channel, onClose }: { customer: Customer; channel: Channel; onClose: () => void }) {
  const toast = useToast();
  const { setCustomerMemo } = useStore();
  const [memo, setMemo] = useState(customer.memo);
  const linked = jobs.filter((job) => job.customerId === customer.id);

  return (
    <aside className="inbox-detail" aria-label="고객 정보">
      <header className="inbox-detail-head">
        <Text as="h2" level="t6" weight="semibold" color="strong">
          고객 정보
        </Text>
        <IconButton size="sm" aria-label="고객 정보 닫기" className="inbox-detail-close" onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </header>

      <div className="inbox-detail-scroll">
        <section className="inbox-detail-part">
          <dl className="inbox-facts">
            <dt>이름</dt>
            <dd>{customer.name}</dd>
            <dt>연락처</dt>
            <dd>{customer.phone}</dd>
            <dt>문의 경로</dt>
            <dd>{channelLabel[channel]}</dd>
            <dt>방문</dt>
            <dd>{customer.visits > 0 ? `${customer.visits}회 · ${customer.since}부터` : '아직 방문한 적이 없어요'}</dd>
          </dl>
        </section>

        <section className="inbox-detail-part">
          <Text as="h3" level="t6" weight="semibold" color="strong">
            수리{linked.length > 0 && <span className="inbox-part-count">{linked.length}</span>}
          </Text>
          {linked.length === 0 ? (
            <Text as="p" level="st10" color="alternative">
              맡긴 자전거가 없어요. 자전거를 접수하면 여기에 연결돼요.
            </Text>
          ) : (
            <ul className="inbox-jobs">
              {linked.map((job) => (
                <li key={job.id}>
                  <JobRow job={job} />
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="inbox-detail-part">
          <Field label="고객 메모" description="직원만 볼 수 있고, 이 고객의 모든 문의에 보여요">
            <TextArea autoGrow rows={2} value={memo} onChange={(event) => setMemo(event.target.value)} />
          </Field>
          {memo !== customer.memo && (
            <div className="inbox-actions">
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  setCustomerMemo(customer.id, memo);
                  toast.show({ title: '고객 메모를 저장했어요', type: 'success' });
                }}
              >
                메모 저장
              </Button>
              <TextButton size="sm" color="neutral" onClick={() => setMemo(customer.memo)}>
                되돌리기
              </TextButton>
            </div>
          )}
        </section>
      </div>
    </aside>
  );
}
