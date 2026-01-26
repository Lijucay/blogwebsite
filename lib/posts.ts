import fs from 'node:fs/promises';
import path from "node:path";
import matter from "gray-matter";
import {unified} from "unified";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import rehypeShiki from "@shikijs/rehype";
import rehypeStringify from "rehype-stringify";
import { cache } from 'react';
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

export interface PostData {
    id: string;
    title: string;
    date: string;
    pdfUrl?: string;
    category: string;
    content: string;
}

export interface PostIndex {
    id: string;
    title: string;
    date: string;
    category: string;
    excerpt: string;
}

const postDir = path.join(process.cwd(), 'posts');

function findFilePathForId(allFilePaths: string[], id: string) {
    return allFilePaths.find((p) => path.basename(p).replace(/\.mdx$/, "") === id) ?? null;
}

export const getPostById = cache(async (id: string) => {
    const allFilePaths = await getAllFiles(postDir);
    const fullPath = findFilePathForId(allFilePaths, id);
    if (!fullPath) return null;

    const category = path.basename(path.dirname(fullPath));
    const fileContents = await fs.readFile(fullPath, 'utf8');
    const matterResult = matter(fileContents);

    const processedContent = await unified()
        .use(remarkParse)
        .use(remarkMath)
        .use(remarkRehype)
        .use(rehypeShiki, { theme: 'material-theme-ocean' })
        .use(rehypeKatex)
        .use(rehypeStringify)
        .process(matterResult.content);

    return {
        id,
        category,
        ...(matterResult.data as Omit<PostData, 'id' | 'category' | 'content'>),
        content: processedContent.toString()
    } satisfies PostData;
});

export const getPostIndex = cache(async (): Promise<PostIndex[]> => {
    const allFilePaths = await getAllFiles(postDir);

    const posts = await Promise.all(
        allFilePaths.map(async (fullPath) => {
            const id = path.basename(fullPath).replace(/\.mdx$/, "");
            const category = path.basename(path.dirname(fullPath));

            const fileContents = await fs.readFile(fullPath, 'utf8');
            const matterResult = matter(fileContents);

            const raw = matterResult.content.trim();
            const excerpt= raw
                .replace(/\n+/g, " ")
                .slice(0, 180);

            return {
                id,
                category,
                ...(matterResult.data as Omit<PostIndex, 'id' | 'category' | 'excerpt'>),
                excerpt
            };
        })
    );

    return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
})

async function getAllFiles(dirPath: string): Promise<string[]> {
    const dirents = await fs.readdir(dirPath, { withFileTypes: true });

    const results = await Promise.all(
        dirents.map(async (dirent) => {
            const fullPath = path.join(dirPath, dirent.name);
            if (dirent.isDirectory()) return getAllFiles(fullPath);
            if (dirent.isFile() && dirent.name.endsWith('.mdx')) return [fullPath];
            return [];
        })
    );
    return results.flat();
}

const norm = (s: string) =>
    (s ?? "")
        .toLowerCase()
        .trim()
        .replaceAll("_", " ")
        .replace(/\s+/g, "")

export async function getFilteredEntries<T extends { title: string; category: string; }>(
    query: string,
    entries: T[],
    filter: string
) {
    const q = norm(query);

    return entries.filter((entry) => {
        const matchesQuery =
            !q || norm(entry.title).includes(q) || norm(entry.category).includes(q);
        const matchesFilter = filter === 'all' || entry.category === filter;

        return matchesQuery && matchesFilter;
    })
}