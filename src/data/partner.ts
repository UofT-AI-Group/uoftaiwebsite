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
        title: 'Recruit technical talent',
        text: 'Share open roles, review opt-in student resumes, and meet undergraduates from computer science, engineering, cognitive science, and finance.',
    },
    {
        icon: GraduationCap,
        title: 'Mentor student researchers',
        text: 'Work one-on-one or in small groups with undergraduates building original machine learning projects and preparing research submissions.',
    },
    {
        icon: Mic,
        title: 'Speak and showcase at ConferenceX',
        text: 'Host a main-stage talk, panel, or hands-on workshop, and run a booth alongside Toronto AI startups and researchers.',
    },
    {
        icon: FlaskConical,
        title: 'Back ProjectX teams',
        text: 'Support prize pools, judge final presentations, and help undergraduates from universities across North America turn research ideas into working papers.',
    },
]

export type PartnerProgram = {
    title: string
    to: string
    cta: string
    photo: Photo
    paragraphs: string[]
}

export const PARTNER_PROGRAMS: PartnerProgram[] = [
    {
        title: 'ConferenceX',
        to: '/conferencex',
        cta: 'See ConferenceX',
        photo: PROGRAMS[1].photo,
        paragraphs: [
            'Our annual two-day conference brings together students, researchers, founders, and industry teams for talks, panels, workshops, and a Toronto AI startup showcase.',
            'Sponsors take the stage for talks and panels, host recruiting booths in the pre-function space, and meet attendees throughout dedicated networking sessions.',
        ],
    },
    {
        title: 'ProjectX',
        to: '/projectx',
        cta: 'See ProjectX',
        photo: PROGRAMS[0].photo,
        paragraphs: [
            'ProjectX is our annual undergraduate machine learning research competition, open to students across disciplines.',
            'Partners fund prize pools, mentor teams over the competition cycle, and serve on the judging panel when finalists present their work.',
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
