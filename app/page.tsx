import Image from "next/image";
import Logo from '@/public/logo_icon.png';
import Search from "@/app/ui/search";
import {Suspense} from "react";
import {BlogEntryGridSkeleton} from "@/app/ui/skeletons";
import EntriesGrid from "@/app/ui/entries/EntriesGrid";
import FilterNav from "@/app/ui/FilterNav";

export default async function Home(props: {
    searchParams?: Promise<{
        query?: string;
        page?: number;
        filter?: string;
    }>;
}) {
    const searchParams = await props.searchParams;
    const query = searchParams?.query || '';
    const filter = searchParams?.filter ?? 'all';
    const currentPage = Number(searchParams?.page) || 1;

  return (
      <div className="w-4/5 mx-auto">
        <header className="flex flex-row items-center w-4/5 mx-auto mt-5">
          <a href="/" className="flex flex-row hover:opacity-80 focus:opacity-60">
              <Image className="pointer-events-none select-none invert" src={Logo.src} width={30} height={30} alt="logo" />
          </a>
            <Search placeholder="Search posts..."/>
        </header>
          <FilterNav />

          <Suspense key={query + currentPage + filter} fallback={BlogEntryGridSkeleton()}>
              <EntriesGrid query={query} filter={filter}/>
          </Suspense>
      </div>
  );
}
