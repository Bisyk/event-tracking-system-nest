import { Module } from '@nestjs/common';
import { ApiService } from './api.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ApiKey } from './entities/apiKey.entity';
import { CryptoModule } from 'src/common/services/crypto/crypto.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([ApiKey], 'postgresConnection'),
    CryptoModule,
  ],
  providers: [ApiService],
  exports: [ApiService],
})
export class ApiModule {}
