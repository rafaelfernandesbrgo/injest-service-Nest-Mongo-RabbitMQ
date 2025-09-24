import {
  Injectable,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateEventDto } from './dto/create-event.dto';
import { Event, EventDocument } from './entities/event.entity';
import { RabbitmqService } from '../rabbitmq/rabbitmq.service';
import { createHash } from 'crypto';

@Injectable()
export class EventsService {
  constructor(
    @InjectModel(Event.name) private eventModel: Model<EventDocument>,
    private readonly rabbitmqService: RabbitmqService,
  ) {}

  private generateIdempotencyKey(createEventDto: CreateEventDto): string {
    const { patientId, ts } = createEventDto;
    const tsDate = new Date(ts);
    const data = `${patientId}_${tsDate.getTime()}`;
    return createHash('sha256').update(data).digest('hex');
  }

  async create(createEventDto: CreateEventDto): Promise<{
    message: string;
    eventData: CreateEventDto;
    idempotencyKey: string;
  }> {
    try {
      const idempotencyKey = this.generateIdempotencyKey(createEventDto);

      const existingEvent = await this.eventModel.findOne({ idempotencyKey });
      if (existingEvent) {
        throw new ConflictException(
          `Event already exists for patientId ${createEventDto.patientId} with the specified date and timestamp`,
        );
      }

      const { patientId, type, data, ts } = createEventDto;

      const eventDataWithKey = {
        patientId,
        type,
        data,
        ts: new Date(ts),
        idempotencyKey,
      };

      this.rabbitmqService.publishEventToQueue(eventDataWithKey);

      return {
        message: 'Event sent to queue for processing',
        eventData: createEventDto,
        idempotencyKey,
      };
    } catch (error) {
      console.error('Error in create method:', error);
      if (error instanceof ConflictException) {
        throw error;
      }

      console.error('Failed to publish event to RabbitMQ:', error);
      throw new BadRequestException('Failed to queue event for processing');
    }
  }

  async findAll(): Promise<EventDocument[]> {
    return this.eventModel.find().exec();
  }

  async findOne(id: string): Promise<EventDocument | null> {
    return this.eventModel.findById(id).exec();
  }
}
