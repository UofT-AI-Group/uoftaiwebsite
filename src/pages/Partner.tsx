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
            <ul>
                <li>
                    <strong>Sponsors:</strong> three sponsorship tiers, detailed
                    in our sponsorship package.
                </li>
                <li>
                    <strong>Community partners:</strong> speaker engagements, or
                    students working with your organization on pro-bono
                    projects.
                </li>
                <li>
                    <strong>Club partners:</strong> joint events with UofT AI.
                </li>
            </ul>
        ),
    },
    {
        question: 'What are the sponsorship tiers?',
        answer: (
            <>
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
                    Email <a href={MAILTO}>{PARTNERSHIPS_EMAIL}</a> for our
                    sponsorship package.
                </p>
            </>
        ),
    },
    {
        question: 'Do UofT AI partnerships renew automatically?',
        answer: (
            <p>
                No. Sponsorships are not renewed automatically. Each partnership
                is reviewed at the end of the year.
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
                    lede="Hire students, mentor researchers, put your team on stage, or support the research itself."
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
                    lede="ConferenceX and ProjectX are our two flagship programs, alongside educational programs and guest lectures through the year."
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
                    lede="Companies, research institutes, and organizations that have supported ConferenceX, ProjectX, and the club."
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
                    sponsorship package or to talk about other ways to work
                    together.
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
