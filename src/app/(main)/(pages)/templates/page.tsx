import Link from "next/link";
import { templates } from "@/lib/marketing";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Templates = () => {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="sticky top-0 z-10 flex items-center justify-between border-b bg-background/50 p-6 text-4xl backdrop-blur-lg">
        Templates
      </h1>

      <div className="flex flex-col gap-6 p-6">
        <p className="max-w-2xl text-sm text-muted-foreground">
          Start from a proven recipe. Open a template, then recreate the flow in
          the visual editor with your own connections.
        </p>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {templates.map((template) => (
            <Card key={template.title} className="flex flex-col">
              <CardHeader>
                <Badge variant="secondary" className="w-fit">
                  {template.category}
                </Badge>
                <CardTitle className="mt-2 text-lg">{template.title}</CardTitle>
                <CardDescription>{template.description}</CardDescription>
              </CardHeader>
              <CardContent className="mt-auto flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  <span className="rounded-full border px-2 py-1">
                    Trigger: {template.trigger}
                  </span>
                  {template.actions.map((action) => (
                    <span
                      key={action}
                      className="rounded-full border px-2 py-1"
                    >
                      {action}
                    </span>
                  ))}
                </div>
                <Button asChild variant="outline" size="sm">
                  <Link href="/workflows">Build this workflow</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Templates;
