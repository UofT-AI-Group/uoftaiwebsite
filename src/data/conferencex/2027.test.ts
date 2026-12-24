import { expect, test } from 'vitest'
import { ticketsAt } from './2027'

const studentDay = (now: string) => {
    const { tag, types } = ticketsAt(new Date(now))
    return { tag, price: types[0].prices[0] }
}

test('drops early bird wording and prices when Zeffy does', () => {
    expect(studentDay('2027-01-10T23:58:00-05:00')).toEqual({
        tag: 'Early bird',
        price: { label: 'Students', now: 25, later: 30 },
    })
    expect(studentDay('2027-01-10T23:59:00-05:00')).toEqual({
        tag: 'On sale',
        price: { label: 'Students', now: 30 },
    })
})
