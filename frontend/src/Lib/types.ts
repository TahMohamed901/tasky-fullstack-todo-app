export interface TaskDTO {
    title: string;
    description: string;
    dueDate: string; // ISO format, ex: '2025-05-06'
    statusId: number;
}
export type Task = {
    id: number;
    title: string;
    description?: string;
    dueDate?: string;
    status: {
      id: number;
      name: "TODO" | "IN_PROGRESS" | "DONE";
    };
  };