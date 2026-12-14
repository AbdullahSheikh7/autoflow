import Link from "next/link";
import { currentUser } from "@clerk/nextjs/server";
import { db } from "@/lib/db";
import { ensureMonthlyCredits } from "@/lib/credits";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Dashboard = async () => {
  const user = await currentUser();
  if (!user) return null;

  const dbUser = await ensureMonthlyCredits(user.id);

  const [workflows, runs, connectionCount] = await Promise.all([
    db.workflows.findMany({
      where: { userId: user.id },
      select: { id: true, name: true, publish: true, updatedAt: true },
      orderBy: { updatedAt: "desc" },
    }),
    db.workflowRun.findMany({
      where: { workflow: { userId: user.id } },
      orderBy: { startedAt: "desc" },
      take: 5,
      include: { workflow: { select: { name: true } } },
    }),
    db.connections.count({ where: { userId: user.id } }),
  ]);

  const publishedCount = workflows.filter((workflow) => workflow.publish).length;
  const credits = dbUser?.credits ?? "0";
  const tier = dbUser?.tier ?? "Free";

  const stats = [
    {
      label: "Workflows",
      value: workflows.length.toString(),
      hint: `${publishedCount} published`,
    },
    {
      label: "Credits",
      value: tier === "Unlimited" ? "Unlimited" : credits,
      hint: `${tier} plan`,
    },
    {
      label: "Connections",
      value: connectionCount.toString(),
      hint: "Apps linked",
    },
    {
      label: "Recent runs",
      value: runs.length.toString(),
      hint: "Last 5 shown below",
    },
  ];

  return (
    <div className="flex flex-col gap-4 overflow-y-auto">
      <h1 className="sticky top-0 z-[10] flex items-center justify-between border-b bg-background/50 p-6 text-4xl backdrop-blur-lg">
        Dashboard
      </h1>

      <div className="flex flex-col gap-6 p-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.label}>
              <CardHeader>
                <CardTitle className="text-sm font-light text-muted-foreground">
                  {stat.label}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-semibold">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.hint}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Your workflows</CardTitle>
              <Button asChild size="sm">
                <Link href="/workflows">Manage</Link>
              </Button>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {workflows.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No workflows yet. Create your first automation from the
                  Workflows page.
                </p>
              ) : (
                workflows.slice(0, 5).map((workflow) => (
                  <Link
                    key={workflow.id}
                    href={`/workflows/editor/${workflow.id}`}
                    className="flex items-center justify-between rounded-lg border p-3 text-sm transition-colors hover:bg-muted/50"
                  >
                    <span>{workflow.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {workflow.publish ? "Published" : "Draft"}
                    </span>
                  </Link>
                ))
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Recent runs</CardTitle>
              <Button asChild size="sm" variant="outline">
                <Link href="/logs">View logs</Link>
              </Button>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {runs.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No runs yet. Publish a workflow connected to Google Drive to
                  see activity here.
                </p>
              ) : (
                runs.map((run) => (
                  <div
                    key={run.id}
                    className="flex items-center justify-between rounded-lg border p-3 text-sm"
                  >
                    <span>{run.workflow.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {run.status}
                    </span>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
