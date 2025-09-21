import { NestFactory } from '@nestjs/core';
import { AppModule } from './../src/app/app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  const httpApp = await NestFactory.create(AppModule);
  await httpApp.listen(3002); // HTTP port

  httpApp.connectMicroservice<MicroserviceOptions>({
    transport: Transport.TCP,
    options: { host: '127.0.0.1', port: 4002 },
  });

  await httpApp.startAllMicroservices();
  console.log(`Users running: http://localhost:3002`);
}

bootstrap();
