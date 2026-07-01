import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Sidebar } from "@/components/sidebar";
import { ActivityFeed } from "@/components/activity-feed";

export default async function DashboardPage() {
  const session = await getServerSession();
  
  if (!session?.user) {
    redirect("/api/auth/signin");
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email! },
    include: {
      workspaces: {
        include: {
          workspace: {
            include: {
              projects: {
                include: {
                  tasks: {
                    where: { assigneeId: user.id },
                  },
                },
              },
            },
          },
        },
      },
      subscription: true,
    },
  });

  const recentTasks = await prisma.task.findMany({
    where: { assigneeId: user?.id },
    orderBy: { updatedAt: "desc" },
    take: 10,
    include: {
      project: true,
      assignee: true,
    },
  });

  const activityLogs = await prisma.activityLog.findMany({
    orderBy: { createdAt: "desc" },
    take: 20,
    include: {
      user: true,
      task: true,
    },
  });

  return (
    <div className="flex min-h-screen">
      <Sidebar user={user!} />
      <main className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, {user?.name || user?.email}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <StatCard title="Total Projects" value={user?.workspaces.reduce((acc, wm) => acc + wm.workspace.projects.length, 0) || 0} />
          <StatCard title="My Tasks" value={recentTasks.length} />
          <StatCard title="Completed" value={recentTasks.filter(t => t.status === "DONE").length} />
          <StatCard title="In Progress" value={recentTasks.filter(t => t.status === "IN_PROGRESS").length} />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="border rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Recent Tasks</h2>
            <div className="space-y-4">
              {recentTasks.map((task) => (
                <div key={task.id} className="flex items-center justify-between p-3 border rounded hover:bg-muted transition-colors">
                  <div>
                    <p className="font-medium">{task.title}</p>
                    <p className="text-sm text-muted-foreground">{task.project.name}</p>
                  </div>
                  <StatusBadge status={task.status} />
                </div>
              ))}
            </div>
          </div>

          <ActivityFeed logs={activityLogs} />
        </div>
      </main>
    </div>
  );
}

function StatCard({ title, value }: { title: string; value: number }) {
  return (
    <div className="border rounded-lg p-6 bg-card">
      <p className="text-sm text-muted-foreground mb-2">{title}</p>
      <p className="text-3xl font-bold">{value}</p>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    TODO: "bg-gray-100 text-gray-800",
    IN_PROGRESS: "bg-blue-100 text-blue-800",
    REVIEW: "bg-yellow-100 text-yellow-800",
    DONE: "bg-green-100 text-green-800",
  };

  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium ${colors[status] || colors.TODO}`}>
      {status.replace("_", " ")}
    </span>
  );
}
