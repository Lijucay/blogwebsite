'use client';

import Link from 'next/link';
import { usePathname } from "next/navigation";
import clsx from 'clsx';

const links = [
    { name: 'All', href: '/'},
    { name: "Node to self", href: '/node_to_self'}
];

export default function NavLinks() {
    const pathname = usePathname();

    return (
        <>
            {links.map((link) => {
                <Link
                    key={link.name}
                    href={link.href}
                    className={clsx(
                        'px-4 py-2 rounded-full bg-gray-200 hover:opacity-80 transition-all',
                        {
                            'bg-black text-white': pathname === link.href,
                        },
                    )}
                >
                    <p>{link.name}</p>
                </Link>
            })}
        </>
    )
}