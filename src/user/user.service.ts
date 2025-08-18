import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import { CryptoService } from 'src/common/services/crypto/crypto.service';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private cryptoService: CryptoService,
  ) {}
  async create(createUserDto: CreateUserDto) {
    const hashedPassword = await this.cryptoService.hashPassword(
      createUserDto.password,
    );

    const user = await this.userRepository.save({
      ...createUserDto,
      password: hashedPassword,
    });

    return user.id;
  }
}
