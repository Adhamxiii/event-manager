import InviteRSVPContent from "@/components/dashboard/InviteRSVPContent";
import React from "react";

const InvitePage = async ({
  params,
  searchParams,
}: {
  params: Promise<{ token: string }>;
  searchParams: Promise<{ submitted?: string }>;
}) => {
  const { token } = await params;
  const query = await searchParams;

  return (
    <InviteRSVPContent token={token} submitted={query.submitted === "1"} />
  );
};

export default InvitePage;
