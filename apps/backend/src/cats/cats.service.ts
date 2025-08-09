import {
  BadRequestException,
  ConflictException,
  Dependencies,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { getModelToken } from '@nestjs/mongoose';
import { Cat } from '@repo/schemas';
import { Model, Error as MongooseError } from 'mongoose';

@Injectable()
@Dependencies(getModelToken(Cat.name))
export class CatsService {
  private readonly catModel: Model<Cat>;

  constructor(catModel: Model<Cat>) {
    this.catModel = catModel;
  }

  async create(createCatDto: Cat) {
    try {
      const createdCat = new this.catModel(createCatDto);
      return await createdCat.save();
    } catch (error) {
      if (error instanceof MongooseError.ValidationError) {
        throw new BadRequestException({
          message: 'Validation failed',
          errors: Object.values(error.errors).map((err) => ({
            field: err.path,
            message: err.message,
          })),
        });
      }

      if ((error as any).code === 11000) {
        throw new ConflictException('Cat with this name already exists');
      }

      // eslint-disable-next-line no-console
      console.error('Error creating cat:', error);
      throw new InternalServerErrorException('Could not create cat');
    }
  }

  async findAll() {
    try {
      return await this.catModel.find().exec();
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error('Error finding cats:', error);
      throw new InternalServerErrorException('Could not retrieve cats');
    }
  }
}
