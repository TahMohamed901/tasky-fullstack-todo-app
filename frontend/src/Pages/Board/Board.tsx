import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AddTaskForm from "@/Components/Forms/AddTaskForm";
import Column from "@/Components/Column/Column";
import NavBar from "@/Components/NavBar/NavBar";
import { useAuthStore } from "@/Stores/useAuthStore";
import { useTaskStore } from "@/Stores/useTasksStore";

const Board = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const navigate = useNavigate();

  const {
    fetchTasks,
    addTask,
  } = useTaskStore();

  useEffect(() => {
  const fetchData = async () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    await fetchTasks();
  };

  fetchData();
}, [isAuthenticated, navigate, fetchTasks]);

  return (
    <>
      {isAuthenticated && (
        <div className="h-[100vh]">
          <NavBar isAuth={isAuthenticated} />
          <div className="p-6 bg-gray-400 flex justify-between min-h-screen">
            <AddTaskForm onAddTask={addTask} />
            <div className="flex gap-6 w-4/5">
              <Column title="A faire" status="TODO" />
              <Column title="En Cours" status="IN_PROGRESS" />
              <Column title="Terminée" status="DONE" />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Board;
