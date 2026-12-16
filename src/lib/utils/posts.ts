import type { CollectionEntry } from "astro:content";

export type PostRow = {
    slug: string;
    title: string;
    description: string;
    date: Date;
    language: "de" | "en";
    topics: string[];
    minutes: number;
};

/** Rendert die Posts einmal, um die Lesezeit aus dem Remark-Plugin zu bekommen. */
export async function toPostRows(posts: CollectionEntry<"blog">[]): Promise<PostRow[]> {
    return Promise.all(
        posts.map(async (post) => {
            const { remarkPluginFrontmatter } = await post.render();
            return {
                slug: post.slug,
                title: post.data.title.trim(),
                description: post.data.description,
                date: post.data.date,
                language: post.data.language,
                topics: post.data.topics,
                minutes: Number(remarkPluginFrontmatter.minutes) || 1,
            };
        }),
    );
}

const dateFormat = new Intl.DateTimeFormat("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" });
const monthFormat = new Intl.DateTimeFormat("de-DE", { month: "long", year: "numeric" });

export const formatDate = (date: Date) => dateFormat.format(date);
export const formatMonth = (date: Date) => monthFormat.format(date);
