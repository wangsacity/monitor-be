import { MiddlewareConsumer, Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { typeOrmAsyncConfig } from './commons/configs/database.config';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './modules/auth/auth.module';
import { UserModule } from './modules/user/user.module';
import { ImageModule } from './modules/image/image.module';
import { LoggerMiddleware } from './commons/interceptors/logger.interceptor';
import { LoggerModule } from './modules/logger/logger.module';
import { UnitModule } from './modules/unit/unit.module';
import { UnitCategoryModule } from './modules/unit-category/unit-category.module';
import { MapModule } from './modules/map/map.module';
import { DashboardModule } from './modules/dashboard/dashboard.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync(typeOrmAsyncConfig),
    AuthModule,
    ImageModule,
    UserModule,
    LoggerModule,
    UnitModule,
    UnitCategoryModule,
    MapModule,
    DashboardModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('*'); // Apply to all routes
  }
}
