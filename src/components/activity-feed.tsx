import { formatDistanceToNow } from "date-fns";

interface ActivityLog {
  id: string;
  action: string;
  entityType: string;
  entityId?: string | null;
  createdAt: string;
  user: {
    id: string;
    name: string | null;
    email: string;
  };
  task?: {
    id: string;
    title: string;
  } | null;
}

interface ActivityFeedProps {
  logs: ActivityLog[];
}

export function ActivityFeed({ logs }: ActivityFeedProps) {
  return (
    <div className="border rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
      <div className="space-y-4">
        {logs.map((log) => (
          <div key={log.id} className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
              <span className="text-sm font-medium">
                {log.user.name?.[0]?.toUpperCase() || log.user.email[0].toUpperCase()}
              </span>
            </div>
            <div className="flex-1">
              <p className="text-sm">
                <span className="font-medium">{log.user.name || log.user.email}</span>{" "}
                {log.action}
                {log.task && (
                  <span className="font-medium"> "{log.task.title}"</span>
                )}
              </p>
              <p className="text-xs text-muted-foreground">
                {formatDistanceToNow(new Date(log.createdAt), { addSuffix: true })}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
