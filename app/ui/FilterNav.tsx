'use client';

import Link from 'next/link';
import { useSearchParams } from "next/navigation";
import React, { useLayoutEffect, useRef, useState } from "react";
import { animated, useSpring } from "@react-spring/web";

const filters = ['all', 'damier', 'qwotable', 'node_to_self'] as const;

export default function FilterNav() {
    const searchParams = useSearchParams();
    const urlFilter = searchParams.get("filter") ?? "all";

    const [optimistic, setOptimistic] = useState<string | null>(null);
    const activeFilter = optimistic ?? urlFilter;

    const containerRef = useRef<HTMLElement | null>(null);
    const pillRefs = useRef(new Map<string, HTMLAnchorElement>());

    const [indicatorTarget, setIndicatorTarget] = useState({ left: 0, width: 0 });

    useLayoutEffect(() => {
        const el = pillRefs.current.get(activeFilter);
        const container = containerRef.current;
        if (!el || !container) return;

        const left = el.offsetLeft;
        const width = el.offsetWidth;

        setIndicatorTarget({ left, width });
        setOptimistic(null);
    }, [activeFilter]);

    const spring = useSpring({
        left: indicatorTarget.left,
        width: indicatorTarget.width,
        config: { tension: 320, friction: 30 }
    });

    const makeHref = (filter: string) => {
        const sp = new URLSearchParams(searchParams.toString());
        if (filter === 'all') sp.delete('filter');
        else sp.set('filter', filter);

        const qs = sp.toString();
        return qs ? `/?${qs}` : `/`;
    }

    return (
        <nav ref={containerRef as any}
             className="relative flex gap-3 mb-8 mt-10 w-full mx-auto overflow-x-scroll scrollbar-hide py-1"
        >
            <animated.div
                style={spring}
                className="absolute top-1 bottom-1 rounded-full bg-white"
            />

            {filters.map((f) => (
                <Link
                    key={f}
                    href={makeHref(f)}
                    onClick={() => setOptimistic(f)}
                    ref={(node) => {
                        if (node) pillRefs.current.set(f, node);
                        else pillRefs.current.delete(f);
                    }}
                    className={`relative z-10 px-4 py-2 rounded-full whitespace-nowrap transition-all duration-150
                     ${activeFilter === f ? "bg-white text-black" : "bg-gray-800 text-white"}
                    `}
                >
                    {f.charAt(0).toUpperCase() + f.slice(1).replaceAll("_", " ")}
                </Link>
            ))}
        </nav>
    );
}