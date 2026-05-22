"use client";

import { useEffect, useMemo, useState } from "react";

import { Task } from "@/types/task";

import {
  getTasks,
  createTask,
  updateTaskStatus,
  deleteTask,
} from "@/services/api";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";

import { Badge } from "@/components/ui/badge";

import { Input } from "@/components/ui/input";

import { Textarea } from "@/components/ui/textarea";

import {
  Trash2,
  CircleDashed,
  Clock3,
  CheckCircle2,
  Loader2,
} from "lucide-react";

type FilterStatus =
  | "all"
  | "todo"
  | "doing"
  | "done";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const [title, setTitle] = useState("");

  const [description, setDescription] =
    useState("");

  const [loading, setLoading] =
    useState(true);

  const [creating, setCreating] =
    useState(false);

  const [filter, setFilter] =
    useState<FilterStatus>("all");

  async function loadTasks() {
    try {
      setLoading(true);

      const data = await getTasks();

      setTasks(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  async function handleCreateTask() {
    if (!title.trim()) return;

    try {
      setCreating(true);

      await createTask(title, description);

      setTitle("");
      setDescription("");

      await loadTasks();
    } catch (error) {
      console.error(error);
    } finally {
      setCreating(false);
    }
  }

  async function handleStatusChange(
    id: string,
    status: "todo" | "doing" | "done"
  ) {
    try {
      await updateTaskStatus(id, status);

      setTasks((prev) =>
        prev.map((task) =>
          task.id === id
            ? { ...task, status }
            : task
        )
      );
    } catch (error) {
      console.error(error);
    }
  }

  async function handleDelete(id: string) {
    try {
      await deleteTask(id);

      setTasks((prev) =>
        prev.filter((task) => task.id !== id)
      );
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  const filteredTasks = useMemo(() => {
    if (filter === "all") return tasks;

    return tasks.filter(
      (task) => task.status === filter
    );
  }, [tasks, filter]);

  const counters = useMemo(() => {
    return {
      all: tasks.length,
      todo: tasks.filter(
        (t) => t.status === "todo"
      ).length,
      doing: tasks.filter(
        (t) => t.status === "doing"
      ).length,
      done: tasks.filter(
        (t) => t.status === "done"
      ).length,
    };
  }, [tasks]);

  function getStatusBadge(status: string) {
    switch (status) {
      case "todo":
        return (
          <Badge className="bg-slate-200 text-slate-700 hover:bg-slate-200 flex gap-1 items-center">
            <CircleDashed className="w-3 h-3" />
            Todo
          </Badge>
        );

      case "doing":
        return (
          <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100 flex gap-1 items-center">
            <Clock3 className="w-3 h-3" />
            Doing
          </Badge>
        );

      case "done":
        return (
          <Badge className="bg-green-100 text-green-700 hover:bg-green-100 flex gap-1 items-center">
            <CheckCircle2 className="w-3 h-3" />
            Done
          </Badge>
        );

      default:
        return null;
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold tracking-tight">
            Task Manager
          </h1>

          <p className="text-slate-500 mt-2">
            Manage your tasks visually
          </p>
        </div>

        <Card className="mb-8 rounded-2xl shadow-sm border-0">
          <CardHeader>
            <CardTitle>Create Task</CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            <Input
              placeholder="Task title"
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
            />

            <Textarea
              placeholder="Task description"
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
            />

            <Button
              onClick={handleCreateTask}
              disabled={creating}
              className="w-full sm:w-fit"
            >
              {creating && (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              )}

              {creating
                ? "Creating..."
                : "Create Task"}
            </Button>
          </CardContent>
        </Card>

        <div className="flex flex-wrap gap-3 mb-8">
          <Button
            variant={
              filter === "all"
                ? "default"
                : "outline"
            }
            onClick={() => setFilter("all")}
          >
            All ({counters.all})
          </Button>

          <Button
            variant={
              filter === "todo"
                ? "default"
                : "outline"
            }
            onClick={() => setFilter("todo")}
          >
            Todo ({counters.todo})
          </Button>

          <Button
            variant={
              filter === "doing"
                ? "default"
                : "outline"
            }
            onClick={() => setFilter("doing")}
          >
            Doing ({counters.doing})
          </Button>

          <Button
            variant={
              filter === "done"
                ? "default"
                : "outline"
            }
            onClick={() => setFilter("done")}
          >
            Done ({counters.done})
          </Button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-slate-500" />
          </div>
        ) : filteredTasks.length === 0 ? (
          <Card className="rounded-2xl border-0 shadow-sm">
            <CardContent className="py-16 text-center">
              <p className="text-slate-500">
                No tasks found
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTasks.map((task) => (
              <Card
                key={task.id}
                className="rounded-2xl border-0 shadow-md hover:shadow-xl transition-all duration-300"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-3">
                    <CardTitle className="text-lg">
                      {task.title}
                    </CardTitle>

                    {getStatusBadge(task.status)}
                  </div>
                </CardHeader>

                <CardContent>
                  <p className="text-slate-600 text-sm min-h-[60px] break-words">
                    {task.description ||
                      "No description"}
                  </p>

                  <div className="flex flex-col gap-3 mt-6">
                    <select
                      value={task.status}
                      onChange={(e) =>
                        handleStatusChange(
                          task.id,
                          e.target.value as "todo" | "doing" | "done"
                        )
                      }
                      className="h-10 rounded-md border border-slate-200 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-slate-300"
                    >
                      <option value="todo">
                        Todo
                      </option>

                      <option value="doing">
                        Doing
                      </option>

                      <option value="done">
                        Done
                      </option>
                    </select>

                    <Button
                      variant="destructive"
                      onClick={() =>
                        handleDelete(task.id)
                      }
                      className="flex items-center gap-2"
                    >
                      <Trash2 className="w-4 h-4" />

                      Delete
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}