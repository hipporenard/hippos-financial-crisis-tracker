import { SubscriptionForm } from './SubscriptionForm'
import type { Subscription } from '../../types/subscription'

interface Props {
  onAdd: (data: Omit<Subscription, 'id' | 'createdAt'>) => void
  onSuccess: () => void
}

export function AddTab({ onAdd, onSuccess }: Props) {
  return <SubscriptionForm onSubmit={onAdd} onSuccess={onSuccess} />
}
