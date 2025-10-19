import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/Components/ui/card";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Textarea } from "@/Components/ui/textarea";

import { ArrowLeft, ArrowRight, Edit, Save, X, Trash2 } from "lucide-react";
import { z } from "zod";

const taskUpdateSchema = z.object({
  title: z.string().min(3, "Le titre doit contenir au moins 3 caractères."),
  description: z.string().optional(),
});

interface TaskCardProps {
  task: {
    id: number;
    title: string;
    description?: string;
    dueDate?: string;
    status: {
      id: number;
      name: "TODO" | "IN_PROGRESS" | "DONE";
    }
  };
  onMoveTask: (
    taskId: number,
    newStatus: "TODO" | "IN_PROGRESS" | "DONE",
  ) => void;
  onDeleteTask: (taskId: number) => void;
  onUpdateTask: (updatedTask: {
    id: number;
    title: string;
    description: string;
    status:"TODO" | "IN_PROGRESS" | "DONE";
  }) => void;
}

const TaskCard = ({
  task,
  onMoveTask,
  onDeleteTask,
  onUpdateTask,
}: TaskCardProps) => {
  const [errors, setErrors] = useState<{ title?: string; description?: string }>({});
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(
    task.description || ""
  );

  const handleMoveLeft = () => {
    if (task.status.name === "IN_PROGRESS") onMoveTask(task.id, "TODO");
    else if (task.status.name === "DONE") onMoveTask(task.id, "IN_PROGRESS");
  };

  const handleMoveRight = () => {
    if (task.status.name === "TODO") onMoveTask(task.id, "IN_PROGRESS");
    else if (task.status.name === "IN_PROGRESS") onMoveTask(task.id, "DONE");
  };

  const handleSave = () => {
    const validation = taskUpdateSchema.safeParse({
      title: editTitle,
      description: editDescription,
    });
  
    if (!validation.success) {
      const formErrors: { title?: string; description?: string } = {};
      validation.error.errors.forEach((err) => {
        if (err.path[0] === "title") formErrors.title = err.message;
        if (err.path[0] === "description") formErrors.description = err.message;
      });
      setErrors(formErrors);
      return;
    }
  
    setErrors({});
    onUpdateTask({
      id: task.id,
      title: editTitle.trim(),
      description: editDescription.trim(),
      status: task.status.name,
    });
    setIsEditing(false);
  };

  return (
    <Card className="shadow-sm border border-gray-200 ">
      <CardHeader>
        {isEditing ? (
          <div className="space-y-2">
            <Input
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              placeholder="Titre de la tâche"
            />
            {errors.title && (
              <p className="text-red-500 text-sm mt-1">{errors.title}</p>
            )}

            <Textarea
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              placeholder="Description (optionnelle)"
            />
            {errors.description && (
              <p className="text-red-500 text-sm mt-1">{errors.description}</p>
            )}
          </div>
        ) : (
          <>
            <CardTitle className="text-lg">{task.title}</CardTitle>
            {task.description && (
              <CardDescription>{task.description}</CardDescription>
            )}
          </>
        )}
      </CardHeader>

      <CardContent className="flex justify-between flex-wrap gap-2">
        <div className="flex gap-2 w-full justify-end">
          <Button
            variant="outline"
            size="icon"
            onClick={handleMoveLeft}
            disabled={task.status.name === "TODO"}
            title="Déplacer à gauche"
          >
            <ArrowLeft size={16} />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={handleMoveRight}
            disabled={task.status.name === "DONE"}
            title="Déplacer à droite"
          >
            <ArrowRight size={16} />
          </Button>
        </div>

        <div className="flex gap-2">
          {isEditing ? (
            <>
              <Button variant="secondary" size="sm" onClick={handleSave}>
                <Save className="mr-1" size={14} /> Enregistrer
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsEditing(false)}
              >
                <X className="mr-1" size={14} /> Annuler
              </Button>
            </>
          ) : (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsEditing(true)}
            >
              <Edit className="mr-1" size={14} /> Modifier
            </Button>
          )}
          {!isEditing && (
            <Button
              variant="destructive"
              size="sm"
              onClick={() => onDeleteTask(task.id)}
            >
              <Trash2 className="mr-1" size={14} /> Supprimer
            </Button>
          )}

          
        </div>
      </CardContent>
    </Card>
  );
};

export default TaskCard;
