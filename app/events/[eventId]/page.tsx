import EventDetailsContent from "@/components/dashboard/EventDetailsContent";
import { getSession } from "@/lib/auth/server";
import { connection } from "next/server";
import { Suspense } from "react";

async function EventDetailsPageContent({
  params,
}: {
  params: Promise<{ eventId: string }>;
}) {
  await connection();
  const { eventId } = await params;
  const session = await getSession();

  return (
    <EventDetailsContent eventId={eventId} userId={session?.data?.user?.id} />
  );
}

const SingleEventPage = ({
  params,
}: {
  params: Promise<{ eventId: string }>;
}) => {
  return (
    <Suspense fallback={<p className="text-sm text-muted-foreground">Loading...</p>}>
      <EventDetailsPageContent params={params} />
    </Suspense>
  );
};

export default SingleEventPage;
