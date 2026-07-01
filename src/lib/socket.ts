import { Server as HTTPServer } from "http";
import { Server as SocketIOServer, ServerOptions } from "socket.io";
import { NextApiRequest } from "next";
import { Server as NetServer, Socket } from "net";

export type SocketIOHandler = (req: NextApiRequest, res: any) => void | Promise<void>;

export const config = {
  api: {
    bodyParser: false,
  },
};

const ioHandler = (req: NextApiRequest, res: any) => {
  if (!res.socket.server.io) {
    console.log("Initializing Socket.IO...");

    const httpServer: HTTPServer = res.socket.server as unknown as HTTPServer;
    
    const options: ServerOptions = {
      path: "/api/socket",
      addTrailingSlash: false,
      cors: {
        origin: process.env.NEXTAUTH_URL || "http://localhost:3000",
      },
    };

    const io = new SocketIOServer(httpServer, options);
    res.socket.server.io = io;

    io.on("connection", (socket) => {
      console.log("Client connected:", socket.id);

      socket.on("join-project", (projectId: string) => {
        socket.join(`project:${projectId}`);
        console.log(`User ${socket.id} joined project ${projectId}`);
      });

      socket.on("leave-project", (projectId: string) => {
        socket.leave(`project:${projectId}`);
        console.log(`User ${socket.id} left project ${projectId}`);
      });

      socket.on("task-updated", (data: { projectId: string; task: any }) => {
        socket.to(`project:${data.projectId}`).emit("task-updated", data.task);
      });

      socket.on("task-created", (data: { projectId: string; task: any }) => {
        socket.to(`project:${data.projectId}`).emit("task-created", data.task);
      });

      socket.on("task-deleted", (data: { projectId: string; taskId: string }) => {
        socket.to(`project:${data.projectId}`).emit("task-deleted", data.taskId);
      });

      socket.on("disconnect", () => {
        console.log("Client disconnected:", socket.id);
      });
    });
  }

  res.end();
};

export default ioHandler;
