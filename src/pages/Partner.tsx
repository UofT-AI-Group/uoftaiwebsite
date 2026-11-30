import { Link } from 'react-router'
import { Card, CardIcon, CardText, CardTitle } from '@/components/kit/Card'
import { CtaBand } from '@/components/kit/CtaBand'
import { FactRow } from '@/components/kit/FactRow'
import { Faq } from '@/components/kit/Faq'
import type { Question } from '@/components/kit/Faq'
import { LogoWall } from '@/components/kit/LogoWall'
import { MediaRow } from '@/components/kit/MediaRow'
import { PageHero } from '@/components/kit/PageHero'
import { PageMeta } from '@/components/kit/PageMeta'
import { Section, SectionHeading } from '@/components/kit/Section'
import { Button } from '@/components/ui/button'
import { STATS } from '@/data/home'
import {
    PARTNER_DESCRIPTION,
    PARTNER_HERO_PHOTO,
    PARTNER_LOGO_GROUPS,
    PARTNER_OFFERINGS,
    PARTNER_PROGRAMS,
} from '@/data/partner'
import { PARTNERSHIPS_EMAIL } from '@/data/site'

const MAILTO = `mailto:${PARTNERSHIPS_EMAIL}`

const FAQ_ITEMS: Question[] = [
    {
        question: 'How can our organization get involved?',
        answer: (
            <>
                <p>We work with organizations in three main ways:</p>
                <ul>
                    <li>
                        <strong>Sponsors:</strong> financial sponsorship across
                        three tiers for ConferenceX, ProjectX, or year-round
                        programming.
                    </li>
                    <li>
                        <strong>Community partners:</strong> speaker
                        engagements, workshops, mentorship, or pro-bono student
                        project collaborations.
                    </li>
                    <li>
                        <strong>Club partners:</strong> joint events and
                        co-hosted sessions with student groups.
                    </li>
                </ul>
            </>
        ),
    },
    {
        question: 'What are the sponsorship tiers?',
        answer: (
            <>
                <p>Our standard sponsorship tiers are:</p>
                <ul>
                    <li>
                        <strong>Lunar:</strong> $5,000
                    </li>
                    <li>
                        <strong>Planetary:</strong> $10,000
                    </li>
                    <li>
                        <strong>Solar:</strong> $15,000
                    </li>
                </ul>
                <p>
                    Email <a href={MAILTO}>{PARTNERSHIPS_EMAIL}</a> for the
                    current sponsorship package and a full breakdown of benefits
                    at each level.
                </p>
            </>
        ),
    },
    {
        question: 'What do ConferenceX sponsors receive?',
        answer: (
            <p>
                Depending on tier, ConferenceX sponsors receive speaking or
                panel slots, recruiting booths, access to attendee networking
                sessions, and brand placement across the conference site and
                on-site materials alongside our startup showcase.
            </p>
        ),
    },
    {
        question: 'Can we sponsor a single event instead of the full year?',
        answer: (
            <p>
                Yes. Partners can sponsor ConferenceX, ProjectX, or the club as
                a whole. Let us know your goals and timeline when you reach out
                and we will put together a matching option.
            </p>
        ),
    },
    {
        question: 'Do UofT AI partnerships renew automatically?',
        answer: (
            <p>
                No. Sponsorships do not renew automatically. We review every
                partnership together at the end of the year before deciding on
                the next cycle.
            </p>
        ),
    },
]

const Partner = () => (
    <main className="bg-ink font-mono text-fg antialiased">
        <PageMeta title="Partner with us" description={PARTNER_DESCRIPTION} />

        <PageHero
            variant="upcoming"
            title="Partner with us"
            subtitle="Back undergraduate AI research and meet the students building it."
            lede="UofT AI is the University of Toronto's undergraduate AI group. We connect sponsors and partners with students through ConferenceX, ProjectX, mentorship, and campus events."
            photo={PARTNER_HERO_PHOTO}
            actions={
                <>
                    <Button asChild>
                        <a href={MAILTO}>Email partnerships</a>
                    </Button>
                    <Button asChild variant="outline">
                        <a href="#ways-to-partner">Ways to partner</a>
                    </Button>
                </>
            }
        />

        <Section
            id="ways-to-partner"
            heading={
                <SectionHeading
                    kicker="How we work together"
                    lede="Whether you are hiring, mentoring researchers, or putting your team on stage, we shape partnerships around what matters to your organization."
                >
                    Ways to partner with UofT AI
                </SectionHeading>
            }
        >
            <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2">
                {PARTNER_OFFERINGS.map(({ icon, title, text }) => (
                    <Card key={title}>
                        <CardIcon icon={icon} />
                        <CardTitle>{title}</CardTitle>
                        <CardText>{text}</CardText>
                    </Card>
                ))}
            </div>
        </Section>

        <Section
            id="programs"
            tone="raised"
            heading={
                <SectionHeading
                    kicker="Programs & reach"
                    lede="Most partnerships centre on our two annual flagship events, alongside workshops and guest talks through the year."
                >
                    Where sponsors show up
                </SectionHeading>
            }
        >
            <FactRow facts={STATS} countUp className="mt-14" />

            <div className="mt-20 grid gap-16 lg:gap-24">
                {PARTNER_PROGRAMS.map(
                    ({ title, to, cta, photo, paragraphs }, i) => (
                        <MediaRow
                            key={title}
                            photo={photo}
                            title={title}
                            flip={i % 2 === 1}
                        >
                            {paragraphs.map((paragraph) => (
                                <p key={paragraph}>{paragraph}</p>
                            ))}
                            <div className="mt-6">
                                <Button asChild variant="outline" size="sm">
                                    <Link to={to}>{cta}</Link>
                                </Button>
                            </div>
                        </MediaRow>
                    ),
                )}
            </div>
        </Section>

        <Section
            id="sponsors"
            tone="white"
            className="lg:py-24"
            heading={
                <SectionHeading
                    kicker="Track record"
                    className="pb-12"
                    lede="Industry teams, research institutes, and venture firms that have supported ConferenceX and ProjectX."
                >
                    Past sponsors and partners
                </SectionHeading>
            }
        >
            <LogoWall groups={PARTNER_LOGO_GROUPS} />
        </Section>

        <Section
            id="faq"
            tone="raised"
            layout="split"
            heading={
                <SectionHeading
                    kicker="FAQ"
                    lede="Common questions from prospective sponsors and partners."
                >
                    Partnership details
                </SectionHeading>
            }
        >
            <Faq items={FAQ_ITEMS} />
        </Section>

        <CtaBand
            kicker="Get in touch"
            title="Interested in sponsoring UofT AI?"
            lede={
                <>
                    Write to <a href={MAILTO}>{PARTNERSHIPS_EMAIL}</a> for our
                    current sponsorship package or to talk through a custom
                    partnership.
                </>
            }
        >
            <Button asChild>
                <a href={MAILTO}>Email partnerships</a>
            </Button>
            <Button asChild variant="outline">
                <Link to="/conferencex">Explore ConferenceX</Link>
            </Button>
            <Button asChild variant="outline">
                <Link to="/projectx">Explore ProjectX</Link>
            </Button>
        </CtaBand>
    </main>
)

export default Partner
