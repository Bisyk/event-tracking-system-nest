import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user/entities/user.entity';
import { AuthModule } from './auth/auth.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ProjectModule } from './project/project.module';
import { Project } from './project/entities/project.entity';
import { EventModule } from './event/event.module';
import { Event } from './event/entities/event.entity';
import { ApiKey } from './api/entities/apiKey.entity';
import { ApiModule } from './api/api.module';
import { StatsModule } from './stats/stats.module';
import { CacheModule } from '@nestjs/cache-manager';
import KeyvRedis from '@keyv/redis';
import { LoggerMiddleware } from './middleware/logger.middleware';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      name: 'postgresConnection',
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get<string>('DB_USER'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_NAME'),
        synchronize: true,
        entities: [User, Project, ApiKey],
      }),
    }),

    TypeOrmModule.forRootAsync({
      name: 'mongoConnection',
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'mongodb',
        url: configService.get<string>('MONGO_URL'),
        database: configService.get<string>('MONGO_DB'),
        useUnifiedTopology: true,
        synchronize: true,
        entities: [Event],
      }),
    }),

    CacheModule.registerAsync({
      // eslint-disable-next-line @typescript-eslint/require-await
      useFactory: async () => {
        return {
          stores: [new KeyvRedis('redis://localhost:6379')],
          ttl: 1,
        };
      },
    }),

    UserModule,
    AuthModule,
    ProjectModule,
    EventModule,
    ApiModule,
    StatsModule,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('*');
  }
}
