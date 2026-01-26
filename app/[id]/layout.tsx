import "@/app/globals.css";
import "@/app/posts.css";
import "katex/dist/katex.min.css";
import React from "react";

export default function PostLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}