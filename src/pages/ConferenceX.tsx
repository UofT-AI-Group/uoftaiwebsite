import { ArchiveList } from '@/components/kit/ArchiveList'
import { CtaBand } from '@/components/kit/CtaBand'
import { DiscordButton } from '@/components/kit/DiscordButton'
import { Faq } from '@/components/kit/Faq'
import { PageHero } from '@/components/kit/PageHero'
import { PageMeta } from '@/components/kit/PageMeta'
import { Section, SectionHeading } from '@/components/kit/Section'
import { Button } from '@/components/ui/button'
import { PAST_EDITIONS, UPCOMING } from '@/data/conferencex'
import { GENERAL_EMAIL } from '@/data/site'

const { faq, program, tickets } = UPCOMING

const TicketButton = () => (
    <Button asChild>
        <a href={tickets.href}>
            {tickets.cta} <span aria-hidden="true">↗</span>
        </a>
    </Button>
)

/** The next ConferenceX, with every past edition linked below it. */
const ConferenceX = () => (
    <main className="bg-ink font-mono text-fg antialiased">
        <PageMeta
            title={`ConferenceX ${UPCOMING.year}`}
            description={UPCOMING.description}
        />
        <PageHero
            variant="upcoming"
            title="ConferenceX"
            edition={UPCOMING.year}
            subtitle={UPCOMING.theme}
            status={UPCOMING.status}
            lede={UPCOMING.lede}
            facts={UPCOMING.facts}
            actions={
                <>
                    <TicketButton />
                    <DiscordButton variant="outline" />
                    <Button asChild variant="outline">
                        <a href="#past-editions">Past editions</a>
                    </Button>
                </>
            }
        />

        <Section
            id="program"
            tone="raised"
            heading={
                <SectionHeading lede={program.lede}>
                    {program.title}
                </SectionHeading>
            }
        >
            <div className="mt-14 grid gap-x-16 gap-y-12 md:grid-cols-2">
                {program.days.map(({ label, title, text }) => (
                    <article key={title} className="border-t border-line pt-6">
                        <p className="text-[13px] text-dim">{label}</p>
                        <h3 className="mt-4 text-[clamp(36px,4vw,60px)]/[1] tracking-[-0.03em]">
                            {title}
                        </h3>
                        <p className="copy mt-5 max-w-[48ch] text-[17px]/[1.6] text-balance">
                            {text}
                        </p>
                    </article>
                ))}
            </div>
        </Section>

        <Section
            id="tickets"
            heading={
                <SectionHeading lede={tickets.lede} action={<TicketButton />}>
                    Tickets
                </SectionHeading>
            }
        >
            <div className="mt-14 border-b border-hair">
                {tickets.types.map(({ name, text, prices }) => (
                    <article
                        key={name}
                        className="grid gap-x-16 gap-y-8 border-t border-hair py-9 md:grid-cols-[minmax(0,1fr)_auto]"
                    >
                        <div>
                            <h3 className="text-[clamp(22px,2.6vw,36px)]/[1.15] tracking-[-0.02em]">
                                {name}
                            </h3>
                            <p className="copy mt-3 max-w-[48ch] text-base/[1.6] text-balance">
                                {text}
                            </p>
                        </div>
                        <dl className="grid grid-cols-2 md:grid-cols-[repeat(2,180px)]">
                            {prices.map(({ label, now, later }) => (
                                <div key={label}>
                                    <dt className="text-[13px] text-dim">
                                        {label}
                                    </dt>
                                    <dd className="mt-2">
                                        <span className="block text-[clamp(40px,5vw,72px)]/[1] font-light tracking-[-0.04em] tabular-nums">
                                            ${now}
                                        </span>
                                        {later && (
                                            <span className="mt-3 block text-[13px] text-dim">
                                                ${later} after Jan 10
                                            </span>
                                        )}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </article>
                ))}
            </div>
        </Section>

        <Section
            id="faq"
            tone="raised"
            layout="split"
            heading={
                <SectionHeading
                    lede={
                        <p>
                            Have another question? Email us at{' '}
                            <a href={`mailto:${GENERAL_EMAIL}`}>
                                {GENERAL_EMAIL}
                            </a>
                            .
                        </p>
                    }
                >
                    FAQ
                </SectionHeading>
            }
        >
            <Faq items={faq} />
        </Section>

        <Section
            id="past-editions"
            heading={
                <SectionHeading lede={UPCOMING.pastLede}>
                    Past editions
                </SectionHeading>
            }
        >
            <ArchiveList className="mt-12" editions={PAST_EDITIONS} />
        </Section>

        <CtaBand tone="raised" title={UPCOMING.closing} lede={tickets.closing}>
            <TicketButton />
            <DiscordButton variant="outline" />
        </CtaBand>
    </main>
)

export default ConferenceX
