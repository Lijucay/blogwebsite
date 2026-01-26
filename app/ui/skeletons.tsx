export function BlogEntryGridSkeleton() {
    return (
        <div className="mt-6 flow-root">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 12 }).map((_, i) => (
                    <div
                        key={i}
                        className="animate-pulse rounded-xl border p-4 shadow-sm"
                    >
                        {/* category */}
                        <div className="mb-2 h-3 w-20 rounded bg-gray-200" />

                        {/* title */}
                        <div className="mb-3 h-5 w-3/4 rounded bg-gray-200" />
                        <div className="mb-3 h-5 w-1/2 rounded bg-gray-200" />

                        {/* date */}
                        <div className="h-3 w-24 rounded bg-gray-200" />
                    </div>
                ))}
            </div>
        </div>
    );
}