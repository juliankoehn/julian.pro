export const config = {
    site: {
        title: 'Julian Köhn',
        baseUrl: "https://julian.pro",
        basePath: "/",
        defaultLang: "de",
        pageSize: 9,
    },
    contact: {
        key: '2f39df9c-9a7f-41ec-a562-927f53fc69ff'
    },
    metadata: {},
}

export const person = {
    name: "Julian Köhn",
    role: "Geschäftsführer & CTO",
    email: "me@julian.pro",
    linkedin: "https://www.linkedin.com/in/julian-koehn",
    github: "https://github.com/juliankoehn",
    kopexa: "https://kopexa.com",
    rss: "/blog-feed.xml",
}

export type NavTarget = {
    name: string
    to: string
    icon: "person" | "work" | "texts" | "mail"
}

export const primaryNav: NavTarget[] = [
    { name: 'Über mich', to: '/about', icon: 'person' },
    { name: 'Arbeit', to: '/cases', icon: 'work' },
    { name: 'Texte', to: '/blog', icon: 'texts' },
    { name: 'Kontakt', to: '/contact', icon: 'mail' },
]
