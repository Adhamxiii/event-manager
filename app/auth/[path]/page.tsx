import { AuthViewClient } from "@/components/auth/AuthViewClient";
import { connection } from "next/server";
import { Suspense } from "react";

async function AuthPageContent({
  params,
}: {
  params: Promise<{ path: string }>;
}) {
  await connection();
  const { path } = await params;

  return <AuthViewClient path={path} />;
}

export default function AuthPage({
  params,
}: {
  params: Promise<{ path: string }>;
}) {
  return (
    <main className="container mx-auto flex grow flex-col items-center justify-center gap-3 self-center p-4 md:p-6">
      <Suspense fallback={<p className="text-sm text-muted-foreground">Loading...</p>}>
        <AuthPageContent params={params} />
      </Suspense>
    </main>
  );
}
