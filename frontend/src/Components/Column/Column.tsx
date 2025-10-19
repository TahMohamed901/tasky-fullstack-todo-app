import TaskCard from "@/Components/TaskCard/TaskCard";
import { Card, CardHeader, CardTitle } from "@/Components/ui/card";
import { useTaskStore } from "@/Stores/useTasksStore";
import { FiCheckCircle, FiClock, FiXCircle } from "react-icons/fi";
interface ColumnProps {
  title: string;
  status: "TODO" | "IN_PROGRESS" | "DONE";
}
const getStatusBG = (status: "TODO" | "IN_PROGRESS" | "DONE") => {
  switch (status) {
    case "TODO":
      return "bg-red-100";
    case "IN_PROGRESS":
      return "bg-yellow-100";
    case "DONE":
      return "bg-green-100";
    default:
      return "bg-white";
  }
};
const getStatusIcon = (status: "TODO" | "IN_PROGRESS" | "DONE") => {
  switch (status) {
    case "TODO":
      return <FiXCircle className="text-red-500" size={20} />;
    case "IN_PROGRESS":
      return <FiClock className="text-yellow-500" size={20} />;
    case "DONE":
      return <FiCheckCircle className="text-green-500" size={20} />;
    default:
      return null;
  }
};
const Column = ({ title, status }: ColumnProps) => {
const { tasks, moveTask, deleteTask, updateTask } = useTaskStore();
const taskListe = tasks.filter((task)=> task.status.name === status)
return (
    <div className="flex flex-col w-full md:w-1/3">
        <Card className="mb-4 shadow-md">
        <CardHeader className="flex items-center justify-center gap-2 bg-gray-100 p-4 rounded-md border border-gray-200 shadow-sm">
            {getStatusIcon(status)}
            <CardTitle className="text-lg font-semibold text-gray-800">{title}</CardTitle>
            <span className="ml-2 inline-block rounded-full bg-gray-300 px-3 py-0.5 text-xs font-medium text-gray-700 select-none">
                {taskListe.length}
            </span>
        </CardHeader>
        </Card>

        <div className={`flex-1 space-y-4 p-3 rounded-md ${getStatusBG(status)}`}>
            {taskListe.length === 0 ? (
            <div className="text-center text-muted-foreground">Aucune tâche</div>
            ) : (
            taskListe.map((task) => (
                <TaskCard
                key={task.id}
                task={task}
                onMoveTask={moveTask}
                onDeleteTask={deleteTask}
                onUpdateTask={updateTask}
                />
            ))
            )}
        </div>
    </div>
);
};

export default Column;
