// src/main.ts
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // THIS LINE FIXES THE CORS ERROR FOREVER
  app.enableCors({
    origin: '*',        // Allow all origins
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
  });

  const port = process.env.PORT ?? 3000;
  await app.listen(port);

  console.log(`Trovecar API is LIVE on http://localhost:${port}`);
}
bootstrap();