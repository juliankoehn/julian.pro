/**
 * Stationen des Werdegangs – nur Fakten, die Julian selbst genannt hat
 * (bisherige About-Seite und Angaben vom 16.12.2026).
 */
export type Station = {
    when: string;
    title: string;
    text?: string;
    /** Mehrere parallele Rollen an einer Station */
    items?: string[];
    current?: boolean;
};

export const stations: Station[] = [
    {
        when: "ab 2009",
        title: "Freelancer",
        text: "Unzählige Webprojekte begleitet, beraten und umgesetzt.",
    },
    {
        when: "2014",
        title: "Classy Vaper",
        text: "Mitgegründet. Shop, Lieferkette und Logistik-Plattform selbst gebaut.",
    },
    {
        when: "2017",
        title: "Exit",
        text: "Nach drei Märkten erfolgreich verkauft.",
    },
    {
        when: "ab 2018",
        title: "Enterprise-Architektur",
        text: "Sovereign Cloud bei IONOS für das ITZ Bund, KI-Content-Systeme mit Microsoft, SaaS-Skalierung.",
    },
    {
        when: "2019",
        title: "Open Source & Cloud-native",
        text: "Contributor, unter anderem für Kubernetes. Unterstützung und Beratung zu Google Anthos.",
    },
    {
        when: "Heute",
        title: "Bauen, führen, beraten",
        items: [
            "Co-Founder & CTO von Kopexa – Compliance, die aus dem Systemzustand bewiesen wird",
            "Berater bei Dataport, seit April 2026",
            "Co-Founder einer EHS-Plattform, gemeinsam mit Vladimir Dorn – von Grund auf konzipiert und gebaut",
        ],
        current: true,
    },
];
