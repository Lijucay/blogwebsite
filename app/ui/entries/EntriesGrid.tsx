import {getFilteredEntries, getPostIndex} from "@/lib/posts";
import AnimatedEntriesGrid from "@/app/ui/entries/AnimatedEntriesGrid";

export default async function EntriesGrid({
    query,
    filter
}: {
    query: string;
    filter: string;
}) {
    const entries = await getPostIndex();
    const filtered = await getFilteredEntries(query, entries, filter);

    return <AnimatedEntriesGrid entries={filtered}/>
}