import { auth } from "@clerk/nextjs/server";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import ConnectionProvider from "@/providers/connection-provider";
import EditorProvider from "@/providers/editor-provider";
import EditorCanvas from "./_components/editor-canvas";

type Props = { params: Promise<{ id: string }> };

const Editor = async ({ params }: Props) => {
  const { id } = await params;
  const { userId } = await auth();

  if (!userId) notFound();

  const workflow = await db.workflows.findFirst({
    where: { id, userId },
    select: { id: true },
  });

  if (!workflow) notFound();

  return (
    <div className="h-full">
      <EditorProvider>
        <ConnectionProvider>
          <EditorCanvas id={id} />
        </ConnectionProvider>
      </EditorProvider>
    </div>
  );
};

export default Editor;
