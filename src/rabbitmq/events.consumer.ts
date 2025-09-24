import { Controller, Logger } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { delay } from '../common/utils';
import { Event, EventDocument } from '../events/entities/event.entity';
import type {
  EventMessage,
  EventProcessedResponse,
} from './interfaces/message.interface';

@Controller()
export class EventsConsumer {
  private readonly logger = new Logger(EventsConsumer.name);

  constructor(
    @InjectModel(Event.name) private eventModel: Model<EventDocument>,
  ) {}

  // Consumer: Listen for events
  @MessagePattern('event.created')
  async handleEventCreated(
    @Payload() data: EventMessage,
  ): Promise<EventProcessedResponse> {
    this.logger.log('Received event from queue:', data);

    try {
      const existingEvent = await this.eventModel.findOne({
        idempotencyKey: data.idempotencyKey,
      });

      if (existingEvent) {
        this.logger.warn('Event already processed (idempotent):', {
          idempotencyKey: data.idempotencyKey,
          existingEventId: existingEvent._id,
        });

        return {
          processed: true,
          eventId: (existingEvent._id as string).toString(),
          ts: new Date().toISOString(),
        };
      }

      this.logger.log('Processing new event:', data);

      const eventToSave = {
        patientId: data.patientId,
        type: data.type,
        data: data.data,
        ts: data.ts || new Date(),
        idempotencyKey: data.idempotencyKey,
      };

      const createdEvent = new this.eventModel(eventToSave);
      const savedEvent = await createdEvent.save();

      this.logger.log('Event saved to database:', {
        id: savedEvent._id,
        patientId: savedEvent.patientId,
        type: savedEvent.type,
        idempotencyKey: savedEvent.idempotencyKey,
      });

      // Apply delay after saving just to test
      await delay();

      this.logger.log('Event processed successfully with delay');
      return {
        processed: true,
        eventId: (savedEvent._id as string).toString(),
        ts: new Date().toISOString(),
      };
    } catch (error) {
      this.logger.error('Error processing event:', error);
      throw error;
    }
  }
}
