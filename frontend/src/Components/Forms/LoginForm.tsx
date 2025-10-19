// src/pages/Login.jsx
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { Input } from "@/Components/ui/input"
import { Button } from "@/Components/ui/button"
import { useAuthStore} from "@/Stores/useAuthStore"
import { useNavigate } from "react-router-dom"
import { useState } from "react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/Components/ui/form"

const loginSchema = z.object({
  email: z.string().email({ message: "Email invalide" }),
  password: z.string().min(8, { message: "Mot de passe trop court" }),
})

export default function LoginForm() {
  const [error, setError] = useState("");
  const navigate = useNavigate()
  const login = useAuthStore((state) => state.login)
  const form = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  const onSubmit = (values: z.infer<typeof loginSchema>) => {
    console.log("Form values:", values)
    if(values.email === "mohamed.tah901@gmail.com" && values.password === "12345678"){
      login();
      navigate("/")
    }else{
      setError("Email ou mot de passe incorrect")
    }
  }

  return (
    <div className="w-full h-full" >
      <div className="bg-white shadow-xl rounded-xl p-6 w-full h-full">
        <h2 className="text-2xl font-bold mb-6 text-center text-[#2b1117]">Connexion</h2>
        {error && (
          <div className="bg-red-100 border border-red-300 text-red-700 text-sm rounded-md p-3 mb-4 text-center">
            {error}
          </div>
        )}
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 h-full">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel >Email</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="votre@email.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Mot de passe</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="••••••••" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full bg-[#2b1117]">Se connecter</Button>
          </form>
        </Form>
      </div>
    </div>
  )
}
