import { Module } from '@nestjs/common';
// import { ControllerModule } from './controller/controller.module';
// import { ServicesModule } from './services/services.module';
// import { ServiceModule } from './service/service.module';
import { CatService } from './cat.service';
import { CatController } from './cat.controller';

@Module({
  // imports: [ControllerModule, ServicesModule, ServiceModule],
  providers: [CatService],
  controllers: [CatController],
})
export class CatModule {}
