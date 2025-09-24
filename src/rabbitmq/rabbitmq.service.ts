import { Injectable, Inject, Logger } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { Observable } from 'rxjs';

@Injectable()
export class RabbitmqService {
  private readonly logger = new Logger(RabbitmqService.name);

  constructor(
    @Inject('RABBITMQ_SERVICE') private readonly client: ClientProxy,
  ) {}

  async onModuleInit() {
    await this.client.connect();
    this.logger.log('Connected to RabbitMQ');
  }

  async onModuleDestroy() {
    await this.client.close();
    this.logger.log('Disconnected from RabbitMQ');
  }

  // Producer: Send message to queue
  sendMessage(pattern: string, data: any): Observable<any> {
    this.logger.log(`Sending message: ${pattern}`, data);
    return this.client.send(pattern, data);
  }

  // Producer: Emit event (fire and forget)
  emitEvent(pattern: string, data: any): void {
    this.logger.log(`Emitting event: ${pattern}`, data);
    this.client.emit(pattern, data);
  }

  // Send event data to queue
  publishEventToQueue(eventData: any): void {
    try {
      this.emitEvent('event.created', eventData);
      this.logger.log('Event published to queue successfully');
    } catch (error) {
      this.logger.error('Failed to publish event to queue', error);
      throw error;
    }
  }
}
