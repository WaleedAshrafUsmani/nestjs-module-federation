import { NestFactory } from '@nestjs/core';
import { AppModule } from './../src/app/app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  // 1) Start the REST server
  const httpApp = await NestFactory.create(AppModule);
  await httpApp.listen(3001); // <— HTTP port for browser

  // 2) Start the TCP microservice (optional if you need message-based comms)
  const micro = httpApp.connectMicroservice<MicroserviceOptions>({
    transport: Transport.TCP,
    options: { host: '127.0.0.1', port: 4001 }, // <— dedicated TCP port
  });

  await httpApp.startAllMicroservices();
  console.log(`Attendance running: http://localhost:3001`);
}

bootstrap();
