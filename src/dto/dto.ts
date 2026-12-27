import { z } from 'zod';

export const createInfPdfschema = z.object({
  title: z.string().nonempty('Campo de title não pode ser vazio'),
  subtitle: z.string().nonempty('Campo de subtítulo não pode ser vazio'),
  description: z.string().nonempty('Campo de descrição não pode ser vazio'),
  director: z.string().nonempty('Campo de diretor(a) não pode ser vazio'),
  deputyDirector: z
    .string()
    .nonempty('Campo de vice-diretor(a) não pode ser vazio'),
  department: z.string().nonempty('Campo de departamento não pode ser vazio'),
  weekDay: z.string().nonempty('Campo de dia não pode ser vazio'),
  date: z.string().nonempty('Campo de data não pode ser vazio'),
  name: z.string().nonempty('Campo de nome da pessoa não pode ser vazio'),
  titleObervation: z
    .string()
    .nonempty('Campo de observation não pode ser vazio'),
});

export type CreateUserDto = z.infer<typeof createInfPdfschema>;
