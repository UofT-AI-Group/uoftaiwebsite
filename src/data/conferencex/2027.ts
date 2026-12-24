import type { Tickets, UpcomingEdition } from './types'

/** When Zeffy switches from early bird to regular prices. */
const EARLY_BIRD_ENDS = new Date('2027-01-10T23:59:00-05:00')

/** Prices are set on the Zeffy page, so change them there first. */
const TICKET_TYPES = [
    {
        name: '1 day',
        text: 'Build (Saturday) or Break (Sunday), your pick. Includes that day’s talks and workshops, plus breakfast and lunch.',
        students: { earlyBird: 25, regular: 30 },
        general: { earlyBird: 50, regular: 60 },
    },
    {
        name: 'Weekend',
        text: 'Both days, with every talk and workshop, the startup and VC showcase, and breakfast and lunch each day.',
        students: { earlyBird: 40, regular: 50 },
        general: { earlyBird: 80, regular: 100 },
    },
]

export const ticketsAt = (now: Date): Tickets => {
    const earlyBird = now < EARLY_BIRD_ENDS
    const price = (prices: { earlyBird: number; regular: number }) =>
        earlyBird
            ? { now: prices.earlyBird, later: prices.regular }
            : { now: prices.regular }

    return {
        href: 'https://www.zeffy.com/en-CA/ticketing/conferencex-2027-tickets',
        ...(earlyBird
            ? {
                  tag: 'Early bird',
                  status: 'Early bird tickets on sale until Jan 10',
                  cta: 'Get early bird tickets',
                  lede: 'Early bird prices end January 10, or sooner if tickets sell out. Prices are in CAD.',
                  closing:
                      'Tickets are sold on Zeffy. Early bird prices end January 10, or sooner if they sell out.',
              }
            : {
                  tag: 'On sale',
                  status: 'Tickets on sale now',
                  cta: 'Get tickets',
                  lede: 'Prices are in CAD.',
                  closing: 'Tickets are sold on Zeffy.',
              }),
        types: TICKET_TYPES.map(({ name, text, students, general }) => ({
            name,
            text,
            prices: [
                { label: 'Students', ...price(students) },
                { label: 'General', ...price(general) },
            ],
        })),
    }
}

const tickets = ticketsAt(new Date())
const [students, general] = tickets.types[0].prices

export const upcoming2027: UpcomingEdition = {
    year: 2027,
    path: '/conferencex',
    description:
        'ConferenceX 2027: Build / Break is on February 6 and 7 in Toronto. Two days of AI talks, panels and workshops, plus a startup and VC showcase. Tickets are on sale now.',
    theme: 'Build / Break',
    dates: 'Feb 6–7, 2027',
    status: tickets.status,
    lede: 'Build AI on Saturday. Question it and break it on Sunday. Join us for two days of talks, panels and workshops, plus a startup and VC showcase.',
    facts: [
        { label: 'Dates', value: 'Feb 6–7, 2027' },
        { label: 'Location (venue TBA)', value: 'Toronto' },
        { label: 'Student tickets', value: `From $${students.now}` },
        { label: 'General tickets', value: `From $${general.now}` },
    ],
    program: {
        title: 'One day to build, one day to break',
        lede: 'The future of AI won’t be shaped by the people watching from the sidelines. It’ll be shaped by the ones curious enough to build it, and brave enough to question it.',
        days: [
            {
                label: 'Day 1 · Sat, Feb 6',
                title: 'Build',
                text: 'Are bigger AI models better? Hear the debate, meet the founders building in Toronto, and create an AI agent of your own.',
            },
            {
                label: 'Day 2 · Sun, Feb 7',
                title: 'Break',
                text: 'Who decides when AI is safe? Join the conversation on AI regulation, then put Saturday’s agents to the test and find their security flaws.',
            },
        ],
    },
    tickets,
    faq: [
        {
            question: 'When and where is it?',
            answer: 'Saturday, February 6 and Sunday, February 7, 2027, from about 9 AM to 5 PM each day. It’s in Toronto, and we’ll announce the exact venue soon.',
        },
        {
            question: 'Do I need a technical background?',
            answer: 'No. If you’re curious about AI, come.',
        },
        {
            question: 'Can I come for just one day?',
            answer: 'Yes. A 1-day ticket gets you into either Build on Saturday or Break on Sunday.',
        },
        {
            question: 'Is food included?',
            answer: 'Yes. Every ticket includes breakfast and lunch on the days you attend.',
        },
        {
            question: 'Can I get a refund or transfer my ticket?',
            answer: 'You can get a full refund until January 23, or transfer your ticket to someone else until February 4.',
        },
        {
            question: 'What if a day is cancelled or moved online?',
            answer: 'If we have to cancel a day or move it online, we’ll refund you for that day.',
        },
    ],
    pastLede:
        'ConferenceX 2026 speakers included Stephen Wolfram, Janice Stein and David Fleet. Geoffrey Hinton joined us for a panel in 2024.',
    closing: 'Leave having built something.',
}
