import { HomeView } from "@/modules/home/ui/views/home-view";
import { HydrateClient, trpc } from "@/trpc/server";

export const dynamic = "force-dynamic";

interface PageProps {
  searchParams: Promise<{ categoryID?: string }>;
}

const Page = async ({ searchParams }: PageProps) => {
  const { categoryID } = await searchParams;
  void trpc.categories.getMany.prefetch();
  return (
    <HydrateClient>
      <HomeView categoryID={categoryID} />
    </HydrateClient>
  );
};

export default Page;
