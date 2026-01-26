'use client';

import { useSearchParams, usePathname, useRouter } from "next/navigation";
import { useDebouncedCallback } from 'use-debounce';

export default function Search({ className, placeholder }: { className?: string; placeholder: string }) {
    const searchParams = useSearchParams();
    const params = new URLSearchParams(searchParams);

    const pathname = usePathname();
    const { replace } = useRouter();

    const handleSearch = useDebouncedCallback((term) => {
        console.log(term);

        if (term) {
            params.set('query', term);
        } else {
            params.delete('query');
        }

        replace(`${pathname}?${params.toString()}`);

        console.log(term);
    }, 300);

    return (
        <div className={`${className} relative flex flex-1 shrink-0`}>
            <label htmlFor="search" className="sr-only">
                Search
            </label>
            <input
                className="peer block mx-auto w-4/5 rounded-full border-3 border-white text-white py-2.25 pl-10 text-sm outline-2 placeholder:text-gray-500"
                placeholder={placeholder}
                onChange={(e) => {
                    handleSearch(e.target.value);
                }}
                defaultValue={searchParams.get('query')?.toString()}
            />
        </div>
    )
}