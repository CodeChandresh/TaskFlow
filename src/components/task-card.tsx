"use client";

import { format } from "date-fns";
import { MoreVertical, Calendar, User } from "lucide-react";
import { Task, Priority } from "@/types";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

interface TaskCardProps {
  task: Task;
  members: { id: string; name: string | null; email: string }[];
}

const priorityColors: Record<Priority, string> = {
  LOW: "bg-blue-100 text-blue-800",
  MEDIUM: "bg-yellow-100 text-yellow-800",
  HIGH: "bg-orange-100 text-orange-800",
  URGENT: "bg-red-100 text-red-800",
};

export function TaskCard({ task, members }: TaskCardProps) {
  const assignee = members.find((m) => m.id === task.assigneeId);

  return (
    <div className="bg-card border rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <h4 className="font-semibold">{task.title}</h4>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>Edit</DropdownMenuItem>
            <DropdownMenuItem>Delete</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {task.description && (
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {task.description}
        </p>
      )}

      <div className="flex items-center gap-2 mb-3">
        <span
          className={`px-2 py-1 rounded-full text-xs font-medium ${
            priorityColors[task.priority] || priorityColors.MEDIUM
          }`}
        >
          {task.priority}
        </span>
      </div>

      <div className="flex items-center justify-between text-xs text-muted-foreground">
        {assignee ? (
          <div className="flex items-center gap-1">
            <User className="w-3 h-3" />
            <span>{assignee.name || assignee.email}</span>
          </div>
        ) : (
          <div className="flex items-center gap-1">
            <User className="w-3 h-3" />
            <span>Unassigned</span>
          </div>
        )}

        {task.dueDate && (
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            <span>{format(new Date(task.dueDate), "MMM d")}</span>
          </div>
        )}
      </div>
    </div>
  );
}
