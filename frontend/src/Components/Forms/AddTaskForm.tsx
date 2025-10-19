import { useForm } from "react-hook-form"
import { FiPlusCircle } from "react-icons/fi";
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { Input } from "@/Components/ui/input"
import { Button } from "@/Components/ui/button"
import {
Form,
FormField,
FormItem,
FormLabel,
FormControl,
FormMessage,
} from "@/Components/ui/form"
import { Textarea } from "@/Components/ui/textarea"

const taskSchema = z.object({
title: z.string().min(1, { message: "Titre requis" }),
description: z.string().optional(),
})

type TaskSchema = z.infer<typeof taskSchema>

type Props = {
onAddTask: (task: TaskSchema) => void
}

export default function AddTaskForm({ onAddTask }: Props) {
const form = useForm<TaskSchema>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
    title: "",
    description: "",
    },
})

const onSubmit = (values: TaskSchema) => {
    onAddTask(values)
    form.reset()
}

return (
    <div className="w-1/5 h-[40vh] bg-white rounded-xl p-4 shadow-md mx-6 max-w-md">
    <h2 className="text-xl font-semibold mb-4">Ajouter une tâche</h2>
    <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
            <FormItem>
                <FormLabel>Titre</FormLabel>
                <FormControl>
                <Input placeholder="Titre de la tâche" {...field} />
                </FormControl>
                <FormMessage />
            </FormItem>
            )}
        />
        <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
            <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                <Textarea placeholder="Description (optionnelle)" {...field} />
                </FormControl>
                <FormMessage />
            </FormItem>
            )}
        />
        {/* <Button type="submit" className="w-full">Ajouter</Button> */}
        <Button
        type="submit"
        className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-lg transition duration-200 flex items-center justify-center gap-2"
        >
            <FiPlusCircle className="text-lg" />
            Ajouter
        </Button>
        </form>
    </Form>
    </div>
)
}
