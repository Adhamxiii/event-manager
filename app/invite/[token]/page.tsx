import InviteRSVPContent from "@/components/dashboard/InviteRSVPContent";
import { connection } from "next/server";
import { Suspense } from "react";

async function InvitePageContent({
  params,
  searchParams,
}: {
  params: Promise<{ token: string }>;
  searchParams: Promise<{ submitted?: string }>;
}) {
  await connection();
  const { token } = await params;
  const query = await searchParams;

  return (
    <InviteRSVPContent token={token} submitted={query.submitted === "1"} />
  );
}

const InvitePage = ({
  params,
  searchParams,
}: {
  params: Promise<{ token: string }>;
  searchParams: Promise<{ submitted?: string }>;
}) => {
  return (
    <Suspense fallback={<p className="text-sm text-muted-foreground">Loading...</p>}>
      <InvitePageContent params={params} searchParams={searchParams} />
    </Suspense>
  );
};

export default InvitePage;
