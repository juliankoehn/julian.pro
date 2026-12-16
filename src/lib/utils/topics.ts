import type { CollectionEntry } from "astro:content";

/** Themen mit Anzahl, häufigste zuerst. */
export function countTopics(posts: CollectionEntry<"blog">[]) {
    const counts = new Map<string, number>();
    for (const post of posts) {
        for (const topic of post.data.topics) {
            counts.set(topic, (counts.get(topic) ?? 0) + 1);
        }
    }
    return [...counts.entries()]
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "de"));
}
