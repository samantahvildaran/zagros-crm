import {
  forwardRef,
  Inject,
  Injectable,
  Logger,
  OnApplicationShutdown,
  OnModuleInit,
  ServiceUnavailableException,
} from '@nestjs/common';
import { Job, Queue, Worker } from 'bullmq';
import IORedis from 'ioredis';
import { MessagingService } from './messaging.service';

export const MESSAGE_QUEUE = 'woocaplus-message-delivery';

@Injectable()
export class MessagingQueueService
  implements OnModuleInit, OnApplicationShutdown
{
  private readonly logger = new Logger(MessagingQueueService.name);
  private redis: IORedis | null = null;
  private queue: Queue | null = null;
  private worker: Worker | null = null;

  constructor(
    @Inject(forwardRef(() => MessagingService))
    private readonly messaging: MessagingService,
  ) {}

  async onModuleInit() {
    if (process.env.MESSAGE_QUEUE_ENABLED !== 'true') return;
    this.redis = new IORedis(
      process.env.REDIS_URL || 'redis://127.0.0.1:6379',
      { maxRetriesPerRequest: null, connectionName: 'woocaplus-message-queue' },
    );
    await this.redis.ping();
    this.queue = new Queue(MESSAGE_QUEUE, { connection: this.redis });
    if (process.env.MESSAGE_WORKER_ENABLED === 'true') {
      this.worker = new Worker(
        MESSAGE_QUEUE,
        async (job) => this.process(job),
        {
          connection: this.redis,
          concurrency: Number(process.env.MESSAGE_WORKER_CONCURRENCY || 5),
          limiter: {
            max: Number(process.env.MESSAGE_RATE_MAX || 20),
            duration: Number(process.env.MESSAGE_RATE_WINDOW_MS || 1000),
          },
        },
      );
      this.worker.on('failed', (job, error) =>
        this.logger.error(`Message job ${job?.id} failed: ${error.message}`),
      );
    }
  }

  async enqueue(
    data: { recipientId: string; campaignId: string },
    jobId: string,
  ) {
    if (!this.queue)
      throw new ServiceUnavailableException('صف ارسال پیام فعال نیست');
    return this.queue.add('send-message', data, {
      jobId,
      attempts: Number(process.env.MESSAGE_JOB_ATTEMPTS || 3),
      backoff: {
        type: 'exponential',
        delay: Number(process.env.MESSAGE_RETRY_BASE_MS || 5000),
      },
      removeOnComplete: { age: 86400 },
      removeOnFail: { age: 604800 },
    });
  }

  private async process(_job: Job) {
    await this.messaging.processDelivery(
      String(_job.data.recipientId),
      String(_job.data.campaignId),
    );
  }

  async onApplicationShutdown() {
    await this.worker?.close();
    await this.queue?.close();
    await this.redis?.quit();
  }
}
