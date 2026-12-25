import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableShutdownHooks();

  app.useGlobalFilters(new AllExceptionsFilter());

  // فعال کردن CORS
  app.enableCors({
    origin: [
      'http://localhost:3001',
      'http://localhost:3002',
      'http://127.0.0.1:3001',
      'http://127.0.0.1:3002',
      'https://foundry-admin.woocaplus.ir',
      'https://foundry.woocaplus.ir',
      'https://foundry-api.woocaplus.ir',
      'https://admin-saya.woocaplus.ir',
      'https://saya.woocaplus.ir',
      'https://saya-api.woocaplus.ir',
      'https://admin-zagros.woocaplus.ir',
      'https://zagros.woocaplus.ir',
      'https://zagros-api.woocaplus.ir',
    ],
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    allowedHeaders:
      'Content-Type,Authorization,Idempotency-Key,x-api-token,X-Timestamp,X-Nonce,X-Signature',
    credentials: true,
  });

  app.setGlobalPrefix('api');

  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`🚀 Server running on http://localhost:${port}/api`);
}
bootstrap();
