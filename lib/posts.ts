import fs from 'fs';
import path from "path";
import matter from "gray-matter";
import {remark} from "remark";
import html from 'remark-html';
import {unified} from "unified";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import rehypeShiki from "@shikijs/rehype";
import rehypeStringify from "rehype-stringify";

export interface PostData {
    id: string;
    title: string;
    date: string;
    category: string;
    content: string;
}

const postDir = path.join(process.cwd(), 'posts');

function getAllFiles(dirPath: string, arrayOfFiles: string[] = []): string[] {
    const files = fs.readdirSync(dirPath);

    files.forEach((file) => {
        const fullPath = path.join(dirPath, file);
        if (fs.statSync(fullPath).isDirectory()) {
            arrayOfFiles = getAllFiles(fullPath, arrayOfFiles);
        } else if (file.endsWith('.mdx')) {
            arrayOfFiles.push(fullPath);
        }
    });

    return arrayOfFiles;
}

export async function getSortedPostsData(): Promise<PostData[]> {
    const allFilePaths = getAllFiles(postDir);

    const postPromises = allFilePaths.map(async (fullPath) => {
        const id = path.basename(fullPath).replace(/\.mdx$/, '');

        const category = path.basename(path.dirname(fullPath));

        const fileContents = fs.readFileSync(fullPath, 'utf8');
        const matterResult = matter(fileContents);

        const processedContent = await unified()
            .use(remarkParse)
            .use(remarkRehype)
            .use(rehypeShiki, {
                theme: 'material-theme-ocean',
            })
            .use(rehypeStringify)
            .process(matterResult.content)

        const contentHtml = processedContent.toString();

        return {
            id,
            category,
            ...(matterResult.data as Omit<PostData, 'id' | 'category' | 'content'>),
            content: contentHtml
        };
    });

    const allPostsData = await Promise.all(postPromises);

    return allPostsData.sort((a, b) => (a.date < b.date ? 1 : -1));
}