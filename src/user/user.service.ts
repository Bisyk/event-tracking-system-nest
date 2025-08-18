import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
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
    let user = await this.userRepository.findOne({
      where: {
        email: createUserDto.email,
      },
    });

    if (user) {
      throw new BadRequestException('User with this email already exist');
    }

    const hashedPassword = await this.cryptoService.hashPassword(
      createUserDto.password,
    );

    user = await this.userRepository.save({
      ...createUserDto,
      password: hashedPassword,
    });

    return {
      message: `User with id: ${user.id} created`,
    };
  }

  async login(createUserDto: CreateUserDto) {
    const user = await this.userRepository.findOne({
      where: {
        email: createUserDto.email,
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const isValid = await this.cryptoService.verifyPassword(
      createUserDto.password,
      user.password,
    );

    if (!isValid) {
      throw new BadRequestException('You entered wrong password');
    }

    return { message: 'User logged in' };
  }
}
