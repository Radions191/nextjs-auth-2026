import { auth } from "@/lib/auth";
import { headers } from "next/headers";

// protecded behind authentication,
async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    return <h1 className="mt-10 text-center">Du er ikke logget inn</h1>;
  }

  return (
    <div className="text-center mt-10">
      <h1> Du er nå på DashboardPage</h1>
      <pre>{JSON.stringify(session, null, 2)}</pre>
    </div>
  );
}
export default DashboardPage;
