import EventDetailsContent from "@/components/dashboard/EventDetailsContent";
import { getSession } from "@/lib/auth/server";
import React from "react";

const SingleEventPage = async ({
  params,
}: {
  params: Promise<{ eventId: string }>;
}) => {
  const { eventId } = await params;
  const session = await getSession();

  return (
    <EventDetailsContent eventId={eventId} userId={session?.data?.user?.id} />
  );
};

export default SingleEventPage;
