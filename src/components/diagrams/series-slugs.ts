/** Slugs der Serie „Eine Cloud auf Kubernetes bauen“, für Links aus Diagrammen. */
export type Lang = "de" | "en";

const de = [
    "control-plane",
    "hypervisor-driver",
    "netzwerke",
    "zero-trust",
    "public-api",
    "labels-annotations",
    "observability",
    "block-storage",
    "machine-access",
    "connectivity",
    "object-storage",
    "day-2-operations",
    "hardening",
    "backup",
    "operator-access",
    "security-operations",
];

const en = de.map((s) => (s === "netzwerke" ? "networks" : s));

export const partHref = (lang: Lang, part: number): string => {
    if (lang === "en" && part === 1) return "/blog/kubernetes-controller-golang";
    const list = lang === "de" ? de : en;
    const prefix = lang === "de" ? "cloud-auf-kubernetes-bauen-" : "building-a-cloud-on-kubernetes-";
    return `/blog/${prefix}${list[part - 1]}`;
};
