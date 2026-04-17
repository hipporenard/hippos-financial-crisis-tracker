import { useState } from 'react'
import { BottomTabBar } from './components/layout/BottomTabBar'
import { OverviewTab } from './components/overview/OverviewTab'
import { AddTab } from './components/add/AddTab'
import { ChartTab } from './components/chart/ChartTab'
import { useSubscriptions } from './hooks/useSubscriptions'
import type { Tab } from './types/subscription'

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('overview')
  const { subscriptions, addSubscription, deleteSubscription } = useSubscriptions()

  return (
    <div className="min-h-screen bg-[#FFF5F8] text-[#1A0A10]">
      <main className="pb-24 min-h-screen">
        {activeTab === 'overview' && (
          <OverviewTab
            subscriptions={subscriptions}
            onDelete={deleteSubscription}
            onGoToAdd={() => setActiveTab('add')}
          />
        )}
        {activeTab === 'add' && (
          <AddTab
            onAdd={addSubscription}
            onSuccess={() => setActiveTab('overview')}
          />
        )}
        {activeTab === 'chart' && (
          <ChartTab
            subscriptions={subscriptions}
            onGoToAdd={() => setActiveTab('add')}
          />
        )}
      </main>
      <BottomTabBar activeTab={activeTab} onChange={setActiveTab} />
    </div>
  )
}
