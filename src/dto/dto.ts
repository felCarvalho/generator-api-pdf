import { z } from "zod";
import { weekDayEnum } from "../entity/generator.entity.js";

export const createInfPdfschema = z.object({
    title: z.string().nonempty("Campo de title não pode ser vazio").max(50),
    subtitle: z
        .string()
        .nonempty("Campo de subtítulo não pode ser vazio")
        .max(30),
    description: z
        .string()
        .nonempty("Campo de descrição não pode ser vazio")
        .max(200),
    director: z
        .string()
        .nonempty("Campo de diretor(a) não pode ser vazio")
        .max(50),
    deputyDirector: z
        .string()
        .nonempty("Campo de vice-diretor(a) não pode ser vazio")
        .max(50),
    congregation: z
        .string()
        .nonempty("Campo de congregação não pode ser vazio")
        .optional(),
    department: z
        .string()
        .nonempty("Campo de departamento não pode ser vazio")
        .max(50),
    weekDay: z.enum([
        "segunda-feira",
        "terça-feira",
        "quarta-feira",
        "quinta-feira",
        "sexta-feira",
    ]),
    date: z.string().nonempty("Campo de data não pode ser vazio"),
    name: z.string().nonempty("Campo de nome da pessoa não pode ser vazio"),
    titleObervation: z.string().optional(),
});

export type CreateInfPdfDto = z.infer<typeof createInfPdfschema>;
