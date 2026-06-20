import DashboardContent from "@/components/dashboard/DashboardContent";
import { getSession } from "@/lib/auth/server";
import { connection } from "next/server";
import { Suspense } from "react";

async function DashboardWithSession() {
  await connection();
  const session = await getSession();

  return <DashboardContent userId={session?.data?.user?.id} />;
}

const DashboardPage = () => {
  return (
    <Suspense fallback={<p className="text-sm text-muted-foreground">Loading...</p>}>
      <DashboardWithSession />
    </Suspense>
  );
};

export default DashboardPage;
