import { AccountInformationCard } from "@/components/account/AccountInformationCard"
import { AccountProfileCard } from "@/components/account/AccountProfileCard"
import { AccountStatisticsCards } from "@/components/account/AccountStatisticsCards"
import { FavoriteClientsCard } from "@/components/account/FavoriteClientsCard"
import { NextInterventionCard } from "@/components/account/NextInterventionCard"
import { RecentBookingsCard } from "@/components/account/RecentBookingsCard"
import { History, type HistoryReservation } from "@/pages/history"
import {
  type AccountBooking,
  type FavoriteClient,
  type NextIntervention,
  type StatisticDefinition,
  type UserData,
} from "@/data/data-account"

interface AccountOverviewProps {
  data: {
    statistics: StatisticDefinition[]
    nextIntervention: NextIntervention | null
    favoriteClients: FavoriteClient[]
    favoriteClientsLoading: boolean
    favoriteClientsError: string | null
  }
  user: UserData
  upcomingBookings: AccountBooking[]
  interventionHistory: HistoryReservation[]
  onSelectTab: (tab: string) => void
}

export function AccountOverview({
  data,
  user,
  upcomingBookings,
  interventionHistory,
  onSelectTab,
}: AccountOverviewProps) {
  return (
    <>
      <AccountProfileCard user={user} />
      <AccountStatisticsCards user={user} statistics={data.statistics} />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.25fr)_minmax(280px,.75fr)]">
        <NextInterventionCard intervention={data.nextIntervention} />
        <AccountInformationCard user={user} />
      </div>

      <RecentBookingsCard
        bookings={upcomingBookings}
        onSelectTab={onSelectTab}
      />
      <History history={interventionHistory} />
      {user.role === "professional" && (
        <FavoriteClientsCard
          clients={data.favoriteClients}
          isLoading={data.favoriteClientsLoading}
          error={data.favoriteClientsError}
        />
      )}
    </>
  )
}
