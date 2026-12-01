import type { Milestone as KitMilestone } from '@/components/kit/Timeline'
import type { Milestone } from '@/data/projectx/types'

const torontoDate = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Toronto',
})

/**
 * Marks each milestone as done, next or still to come. Every milestone sharing
 * the earliest upcoming `until` date is next, since items like parallel stream
 * sessions run at the same time. Milestones without an `until` date count as
 * done, so past cycles need no dates at all.
 */
export const withStates = (
    items: Milestone[],
    now = new Date(),
): KitMilestone[] => {
    const today = torontoDate.format(now)
    const nextUntil = items
        .map(({ until }) => until)
        .filter((until) => until && until >= today)
        .sort()[0]
    return items.map(({ until, ...item }) => ({
        ...item,
        state:
            !until || until < today
                ? 'past'
                : until === nextUntil
                  ? 'next'
                  : 'future',
    }))
}
