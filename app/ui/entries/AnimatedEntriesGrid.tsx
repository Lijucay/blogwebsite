"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { PostIndex } from "@/lib/posts";

export default function AnimatedEntriesGrid({
    entries
}: {
    entries: PostIndex[]
}) {
    return (
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          initial="hidden"
          animate="show"
          variants={{
              hidden: {},
              show: {
                  transition: { staggerChildren: 0.04, delayChildren: 0.03 }
              }
          }}
        >
            <AnimatePresence mode="popLayout">
                {entries.map((e) => (
                    <motion.div
                        key={e.id}
                        layout
                        variants={{
                            hidden: { opacity: 0, y: 10, filter: "blur(4px)" },
                            show: { opacity: 1, y: 0, filter: "blur(0px)" },
                        }}
                        exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
                        transition={{ duration: 0.18, ease: "easeOut" }}
                    >
                        <Link href={`/${e.id}`} className="block rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow p-4">
                            <div className="text-xs font-mono uppercase tracking-wide text-black">{e.category.replaceAll('_', ' ')}</div>
                            <div className="google-sans-flex-title mt-1 font-bold text-xl">{e.title}</div>
                            <div className="text-black">{new Date(e.date).toLocaleString(
                                undefined,
                                {dateStyle: "medium"}
                            )}</div>
                            <div className="">{e.excerpt}...</div>
                        </Link>
                    </motion.div>
                ))}
            </AnimatePresence>
        </motion.div>
    )
}