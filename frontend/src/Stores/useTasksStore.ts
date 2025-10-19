// src/Stores/useTaskStore.ts
import { create } from "zustand";
import {
  getAllTasks,
  createTask,
  updateTask as updateTaskApi,
  updateTaskStatus,
  deleteTask as deleteTaskApi,
} from "@/Api/tasksServices";

import { Task } from "@/Lib/types";

type Status = "TODO" | "IN_PROGRESS" | "DONE";

type TaskStore = {
  tasks: Task[];
  fetchTasks: () => Promise<void>;
  addTask: (task: { title: string; description?: string }) => Promise<void>;
  updateTask: (task: { id: number; title: string; description: string; status: Status }) => Promise<void>;
  moveTask: (taskId: number, newStatus: Status) => Promise<void>;
  deleteTask: (taskId: number) => Promise<void>;
};

const statusMap: Record<Status, number> = {
    TODO: 1,
    IN_PROGRESS: 2,
    DONE: 3,
};

export const useTaskStore = create<TaskStore>((set) => ({
    tasks: [],

    fetchTasks: async () => {
    try {
        const res = await getAllTasks();
        set({ tasks: res.data });
    } catch (error) {
        console.error("Erreur de chargement des tâches", error);
    }
    },

    addTask: async ({ title, description }) => {
    description = description || ""
    try {
        const newTask = {
        title,
        description ,
        dueDate: new Date().toISOString().split("T")[0],
        statusId: statusMap.TODO,
        };
        const res = await createTask(newTask);
        set((state) => ({ tasks: [...state.tasks, res.data] }));
    } catch (error) {
        console.error("Erreur d'ajout de tâche", error);
    }
    },

    updateTask: async ({ id, title, description, status }) => {
    try {
        const taskDTO = {
        title,
        description,
        dueDate: new Date().toISOString().split("T")[0],
        statusId: statusMap[status],
        };
        await updateTaskApi(id, taskDTO);
        set((state) => ({
        tasks: state.tasks.map((task) =>
            task.id === id
            ? {
                ...task,
                title,
                description,
                status: { id: statusMap[status], name: status },
                }
            : task
        ),
        }));
    } catch (error) {
        console.error("Erreur de mise à jour", error);
    }
    },

    moveTask: async (taskId, newStatus) => {
    try {
        await updateTaskStatus(taskId, statusMap[newStatus]);
        set((state) => ({
        tasks: state.tasks.map((task) =>
            task.id === taskId
            ? { ...task, status: { id: statusMap[newStatus], name: newStatus } }
            : task
        ),
        }));
    } catch (error) {
        console.error("Erreur de changement de statut", error);
    }
    },

    deleteTask: async (taskId) => {
    try {
        await deleteTaskApi(taskId);
        set((state) => ({
        tasks: state.tasks.filter((task) => task.id !== taskId),
        }));
    } catch (error) {
        console.error("Erreur de suppression", error);
    }
    },
}));
