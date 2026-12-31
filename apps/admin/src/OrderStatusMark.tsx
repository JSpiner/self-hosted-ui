import { Badge, Text } from '@jspiner/self-hosted-ui';
import { type OrderStatus, orderStatusLabel } from './data';

/**
 * Badges are for rows that need attention. An order that is finished or cancelled needs nothing from
 * the person reading the table, so it is plain grey text; the eye lands on the rows still in motion.
 */
export function OrderStatusMark({ status }: { status: OrderStatus }) {
  if (status === 'done' || status === 'cancelled') {
    return (
      <Text level="t6" color="alternative">
        {orderStatusLabel[status]}
      </Text>
    );
  }
  return <Badge color={status === 'paid' ? 'blue' : 'orange'}>{orderStatusLabel[status]}</Badge>;
}
