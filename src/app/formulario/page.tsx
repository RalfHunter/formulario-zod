"use client"

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from 'zod'

import { Button } from "@/components/ui/button";

import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"

import { Input } from "@/components/ui/input"

const formSchema = z.object({
  nome: z.string().min(2, { error: "O nome deve ter no minimo 2 caracteres." }).max(100, { error: "O nome não pode ter mais de 100 caracteres." }),
  email: z.email({ error: "Email inválido" }),
  idade: z.number({ error: "O usuáro deve ter no minio 18 anos." }).minValue = 18,
  sexo: z.enum(["feminino", "masculino"], { error: "O sexo não é nem feminino e nem masculino." })

})
export default function ProfileForm() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  })
  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values)
  }
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FormField
          control={form.control}
          name="nome"
          render={({field}) =>
          (
            <FormItem>
              <FormLabel>Nome</FormLabel>
            </FormItem>
          )
          }
        />

      </form>
    </Form>
  )
}