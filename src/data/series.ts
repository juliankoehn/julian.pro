/**
 * Artikelserien. Geplante Teile stehen mit Titel, aber ohne Link in der Übersicht,
 * damit Leser sehen, wohin die Serie führt.
 */
export type Lang = "de" | "en";

export type SeriesPart = {
    part: number;
    title: Record<Lang, string>;
};

export type Series = {
    id: string;
    title: Record<Lang, string>;
    parts: SeriesPart[];
};

export const series: Series[] = [
    {
        id: "cloud-on-kubernetes",
        title: {
            de: "Eine Cloud auf Kubernetes bauen",
            en: "Building a cloud on Kubernetes",
        },
        parts: [
            {
                part: 1,
                title: {
                    de: "Die Control Plane: API, Custom Resources und ein IaaS-Controller",
                    en: "The control plane: API, custom resources and an IaaS controller",
                },
            },
            {
                part: 2,
                title: {
                    de: "Der Hypervisor-Driver: Proxmox als Adapter, Credentials mit OpenBao",
                    en: "The hypervisor driver: Proxmox as an adapter, credentials with OpenBao",
                },
            },
            {
                part: 3,
                title: {
                    de: "Netzwerke und Virtual Private Clouds",
                    en: "Networks and virtual private clouds",
                },
            },
            {
                part: 4,
                title: {
                    de: "Zero Trust für die Infrastruktur: Workload-Identität, mTLS und Policies",
                    en: "Zero trust for the infrastructure: workload identity, mTLS and policies",
                },
            },
            {
                part: 5,
                title: {
                    de: "Die Public API: Tenants, Permissions und Metering",
                    en: "The public API: tenants, permissions and metering",
                },
            },
            {
                part: 6,
                title: {
                    de: "Labels, Annotations und Ownership: Wem gehört was?",
                    en: "Labels, annotations and ownership: who owns what?",
                },
            },
            {
                part: 7,
                title: {
                    de: "Observability: Logging, Metriken, Tracing und Alerts",
                    en: "Observability: logging, metrics, tracing and alerts",
                },
            },
            {
                part: 8,
                title: {
                    de: "Block Storage: Volumes, Images und Snapshots",
                    en: "Block storage: volumes, images and snapshots",
                },
            },
            {
                part: 9,
                title: {
                    de: "Zugang zur Maschine: SSH-Keys, Cloud-Init und Konsole",
                    en: "Access to the machine: SSH keys, cloud-init and console",
                },
            },
            {
                part: 10,
                title: {
                    de: "Verbindung nach außen: öffentliche IPs, NAT, Load Balancer und DNS",
                    en: "Connectivity: public IPs, NAT, load balancers and DNS",
                },
            },
            {
                part: 11,
                title: {
                    de: "Object Storage: der erste PaaS-Dienst",
                    en: "Object storage: the first PaaS service",
                },
            },
            {
                part: 12,
                title: {
                    de: "Day 2 Operations: Upgrades, Scaling und Ausfälle",
                    en: "Day 2 operations: upgrades, scaling and failures",
                },
            },
            {
                part: 13,
                title: {
                    de: "Hardening: vom Proof of Concept zum professionellen Betrieb",
                    en: "Hardening: from proof of concept to professional operations",
                },
            },
            {
                part: 14,
                title: {
                    de: "Backup und Wiederherstellung",
                    en: "Backup and recovery",
                },
            },
            {
                part: 15,
                title: {
                    de: "Betriebszugriff: was Admins dürfen und was nicht",
                    en: "Operator access: what admins may and may not do",
                },
            },
            {
                part: 16,
                title: {
                    de: "Security Operations: erkennen und reagieren",
                    en: "Security operations: detect and respond",
                },
            },
        ],
    },
];

export const getSeries = (id: string) => series.find((s) => s.id === id);
