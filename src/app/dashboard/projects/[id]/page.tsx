import { getServerSession } from "next-auth";
import { redirect, notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Sidebar } from "@/components/sidebar";
import { KanbanBoard } from "@/components/kanban-board";
import { CreateTaskDialog } from "@/components/create-task-dialog";

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id: projectId } = await params;
  const session = await getServerSession();

  if (!session?.user) {
    redirect("/api/auth/signin");
  }

  const project = await prisma.project.findUnique({
    where: { id: projectId },
    include: {
      workspace: {
        include: {
          members: {
            include: {
              user: true,
            },
          },
        },
      },
      tasks: {
        include: {
          assignee: true,
          creator: true,
        },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!project) {
    notFound();
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">{project.name}</h1>
            <p className="text-muted-foreground">{project.description || "No description"}</p>
          </div>
          <CreateTaskDialog 
            projectId={projectId} 
            members={project.workspace.members.map(m => ({ id: m.user.id, name: m.user.name || m.user.email, email: m.user.email }))}
          />
        </div>

        <KanbanBoard 
          tasks={project.tasks} 
          members={project.workspace.members.map(m => ({ id: m.user.id, name: m.user.name || m.user.email, email: m.user.email }))}
        />
      </main>
    </div>
  );
}
