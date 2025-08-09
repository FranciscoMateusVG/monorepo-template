import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import type { IBreed, ICat } from '@repo/domains'
import type { HydratedDocument } from 'mongoose'

export type CatDocument = HydratedDocument<Cat>

@Schema()
export class BreedSchema implements IBreed {
  @Prop({ type: String })
  name!: string

  @Prop({ type: String, required: true })
  description!: string
}

@Schema({ timestamps: true })
export class Cat implements ICat {
  @Prop({
    type: String,
    required: true
  })
  name!: string

  @Prop({ type: Number })
  tests!: number

  @Prop({ required: true, type: Number })
  age!: number

  @Prop({ required: true, type: BreedSchema })
  breed!: BreedSchema
}

export const CatSchema = SchemaFactory.createForClass(Cat)

CatSchema.index({ name: 1 }, { unique: true })
