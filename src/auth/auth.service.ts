import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { CryptoService } from 'src/common/services/crypto/crypto.service';
import { CreateUserDto } from 'src/user/dto/create-user.dto';
import { UserService } from 'src/user/user.service';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwtService: JwtService,
    private cryptoService: CryptoService,
  ) {}

  async signUp(createUserDto: CreateUserDto) {
    const user = await this.userService.create(createUserDto);

    if (!user) {
      throw new UnauthorizedException();
    }

    const payload = { sub: user.id, email: user.email };
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }

  async signIn(createUserDto: CreateUserDto) {
    const user = await this.userService.getByEmail(createUserDto.email);

    if (!user) {
      throw new UnauthorizedException();
    }

    const isPasswordMatch = await this.cryptoService.verifyPassword(
      createUserDto.password,
      user.password,
    );

    if (!isPasswordMatch) {
      throw new BadRequestException("Password is not correct");
    }

    const payload = { sub: user.id, email: user.email };

    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }
}
