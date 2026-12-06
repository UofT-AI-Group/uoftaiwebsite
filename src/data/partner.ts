import { Briefcase, FlaskConical, GraduationCap, Mic } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { LogoGroup } from '@/components/kit/LogoWall'
import type { Photo } from '@/components/kit/MediaRow'
import { PAST_PARTNERS, PROGRAMS, SPONSORS_2026 } from '@/data/home'
import { logos } from '@/data/projectx/logos'
import boothPhoto from '../static/assets/our-mission.webp'

export const PARTNER_DESCRIPTION =
    'Partner with UofT AI to sponsor ConferenceX and ProjectX, mentor undergraduate ML researchers, and recruit technical talent at the University of Toronto.'

export const PARTNER_HERO_PHOTO: Photo = {
    src: boothPhoto,
    alt: 'A UofT AI member talking with a guest at the Vector Institute booth',
    position: '50% 35%',
}

export type PartnerOffering = {
    icon: LucideIcon
    title: string
    text: string
}

export const PARTNER_OFFERINGS: PartnerOffering[] = [
    {
        icon: Briefcase,
        title: 'Recruit student talent',
        text: 'Get direct access to resumes and cover letters from students in computer science, cognitive science, finance, and other fields.',
    },
    {
        icon: GraduationCap,
        title: 'Mentor student researchers',
        text: 'Run one-on-one and group mentorship with undergraduates working in AI research, including ProjectX teams as they write their papers.',
    },
    {
        icon: Mic,
        title: 'Speak at ConferenceX',
        text: 'Give a talk or host a panel on the ConferenceX main stage, as RBC, EY, and Intact did in 2026.',
    },
    {
        icon: FlaskConical,
        title: 'Back undergraduate research',
        text: 'Give leading undergraduates a platform to showcase their AI research through ProjectX, where finalists present their work at ConferenceX.',
    },
]

export type PartnerProgram = {
    title: string
    to: string
    cta: string
    photo: Photo
    paragraphs: string[]
}

const programPhoto = (id: string) => {
    const program = PROGRAMS.find((p) => p.id === id)
    if (!program) throw new Error(`Unknown program: ${id}`)
    return program.photo
}

export const PARTNER_PROGRAMS: PartnerProgram[] = [
    {
        title: 'ConferenceX',
        to: '/conferencex',
        cta: 'See ConferenceX',
        photo: { ...programPhoto('conferencex'), position: '50% 48%' },
        paragraphs: [
            'Our annual conference brings talks and panels on AI and society together with a showcase of Toronto AI startups and hands-on workshops.',
            'At ConferenceX 2026, RBC and EY gave talks on the main stage and Intact hosted a panel. Networking breaks between sessions connect attendees with recruiters, founders, and researchers.',
        ],
    },
    {
        title: 'ProjectX',
        to: '/projectx',
        cta: 'See ProjectX',
        photo: programPhoto('projectx'),
        paragraphs: [
            "North America's largest undergraduate ML research competition, open to every discipline.",
            'Teams meet mentors and faculty advisors through the cycle, and judges who are professors or AI experts score every submission. The 2021 prize pool was $75,000.',
        ],
    },
]

export const PARTNER_LOGO_GROUPS: LogoGroup[] = [
    {
        title: 'ConferenceX 2026 sponsors',
        logos: SPONSORS_2026,
        height: 44,
    },
    {
        title: 'Past ConferenceX & club partners',
        logos: PAST_PARTNERS,
        height: 34,
    },
    {
        title: 'Past ProjectX sponsors',
        logos: logos(
            'google',
            'deepmind',
            'nvidia',
            'intel',
            'ibm',
            'accenture',
            'moderna',
            '23andme',
            'altaml',
        ),
        height: 34,
        balance: true,
    },
]
