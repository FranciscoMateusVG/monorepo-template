import { z } from 'zod'

const ZodBreedSchema = z.object({
  name: z.string(),
  description: z.string()
})

const ZodCatSchema = z.object({
  name: z.string(),
  age: z.number(),
  tests: z.number(),
  breed: ZodBreedSchema
})

type IBreed = z.infer<typeof ZodBreedSchema>
type ICat = z.infer<typeof ZodCatSchema>

class BaseCat implements ICat {
  name: string
  age: number
  tests: number
  breed: IBreed

  constructor(data: ICat) {
    this.name = data.name
    this.age = data.age
    this.tests = data.tests
    this.breed = data.breed
  }
}

export { BaseCat, ZodBreedSchema, ZodCatSchema }
export type { IBreed, ICat }
