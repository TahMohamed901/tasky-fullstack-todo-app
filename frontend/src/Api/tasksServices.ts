import api from '@/Api/axios';
import { TaskDTO } from '@/Lib/types'; // Assure-toi d'avoir un type DTO

export const getAllTasks = () => api.get('/tasks/all');

export const getTaskById = (id: number) => api.get(`/tasks/${id}`);

export const createTask = (task: TaskDTO) => api.post('/tasks', task);

export const updateTask = (id: number, task: TaskDTO) => api.put(`/tasks/${id}`, task);

export const deleteTask = (id: number) => api.delete(`/tasks/${id}`);

export const updateTaskStatus = (id: number, newStatusId: number) =>
  api.patch(`/tasks/${id}/${newStatusId}`);
