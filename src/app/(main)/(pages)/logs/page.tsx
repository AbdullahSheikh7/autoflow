import { currentUser } from "@clerk/nextjs/server";
import { db } from "@/lib/db";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const statusVariant = (
  status: string,
): "default" | "secondary" | "destructive" | "outline" => {
  if (status === "success") return "default";
  if (status === "failed") return "destructive";
  if (status === "waiting") return "outline";
  return "secondary";
};

const Logs = async () => {
  const user = await currentUser();
  if (!user) return null;

  const runs = await db.workflowRun.findMany({
    where: { workflow: { userId: user.id } },
    orderBy: { startedAt: "desc" },
    take: 50,
    include: { workflow: { select: { name: true } } },
  });

  return (
    <div className="flex flex-col gap-4 overflow-y-auto">
      <h1 className="sticky top-0 z-10 flex items-center justify-between border-b bg-background/50 p-6 text-4xl backdrop-blur-lg">
        Logs
      </h1>

      <div className="flex flex-col gap-4 p-6">
        {runs.length === 0 ? (
          <Card>
            <CardContent className="p-6 text-sm text-muted-foreground">
              No workflow runs yet. When a published Google Drive workflow
              fires, each run will appear here with its status and message.
            </CardContent>
          </Card>
        ) : (
          runs.map((run) => (
            <Card key={run.id}>
              <CardContent className="flex flex-col gap-2 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-medium">{run.workflow.name}</p>
                  <div className="flex items-center gap-2">
                    <Badge variant={statusVariant(run.status)}>
                      {run.status}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {run.startedAt.toLocaleString()}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  {run.trigger ?? "Unknown trigger"} — {run.message ?? "No details"}
                </p>
                <p className="text-xs text-muted-foreground">
                  Credits used: {run.creditsUsed}
                </p>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default Logs;
