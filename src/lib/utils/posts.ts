import type { CollectionEntry } from "astro:content";

export type PostRow = {
    slug: string;
    title: string;
    description: string;
    date: Date;
    /** Datum der letzten inhaltlichen Überarbeitung */
    updated?: Date;
    language: "de" | "en";
    topics: string[];
    minutes: number;
    /** Sprachen, in denen der Text vorliegt */
    languages: ("de" | "en")[];
};

/** Rendert die Posts einmal, um die Lesezeit aus dem Remark-Plugin zu bekommen. */
export async function toPostRows(posts: CollectionEntry<"blog">[], all: CollectionEntry<"blog">[] = posts): Promise<PostRow[]> {
    return Promise.all(
        posts.map(async (post) => {
            const { remarkPluginFrontmatter } = await post.render();
            return {
                slug: post.slug,
                title: post.data.title.trim(),
                description: post.data.description,
                date: post.data.date,
                updated: post.data.updated,
                language: post.data.language,
                topics: post.data.topics,
                minutes: Number(remarkPluginFrontmatter.minutes) || 1,
                languages: languagesOf(post, all),
            };
        }),
    );
}

const dateFormat = new Intl.DateTimeFormat("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" });
const monthFormat = new Intl.DateTimeFormat("de-DE", { month: "long", year: "numeric" });

export const formatDate = (date: Date) => dateFormat.format(date);
export const formatMonth = (date: Date) => monthFormat.format(date);

/**
 * Ein Text in zwei Sprachen erscheint in Listen nur einmal – bevorzugt auf Deutsch.
 * Die übrigen Versionen sind über den Sprachwechsel im Artikel erreichbar.
 */
export function withoutTranslations<T extends CollectionEntry<"blog">>(posts: T[]): T[] {
    const keys = new Set(posts.filter((p) => p.data.translationKey && p.data.language === "de").map((p) => p.data.translationKey));
    return posts.filter((p) => !(p.data.translationKey && p.data.language !== "de" && keys.has(p.data.translationKey)));
}

/** Sprachen, in denen ein Text vorliegt */
export function languagesOf(post: CollectionEntry<"blog">, all: CollectionEntry<"blog">[]): ("de" | "en")[] {
    if (!post.data.translationKey) return [post.data.language];
    const langs = all.filter((p) => p.data.translationKey === post.data.translationKey).map((p) => p.data.language);
    return (["de", "en"] as const).filter((l) => langs.includes(l));
}
