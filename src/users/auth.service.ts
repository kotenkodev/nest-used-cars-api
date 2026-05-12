import { BadRequestException, Injectable } from '@nestjs/common';
import { UsersService } from './users.service';
import { randomBytes, scrypt as _scrypt } from 'crypto';
import { promisify } from 'util';

const scrypt = promisify(_scrypt);

@Injectable()
export class AuthService {
  constructor(private usersService: UsersService) {}

  async signup(email: string, password: string) {
    const users = await this.usersService.findAll(email);
    if (users.length) {
      throw new Error('Email in use');
    }

    const salt = randomBytes(8).toString('hex');
    const hash = (await scrypt(password, salt, 32)) as Buffer;
    const hashedPassword = salt + '.' + hash.toString('hex');

    return this.usersService.create(email, hashedPassword);
  }

  async signin(email: string, password: string) {
    const [user] = await this.usersService.findAll(email);
    if (!user) {
      throw new Error('User not found');
    }

    const [salt, hash] = user.password.split('.');
    const currentHash = (await scrypt(password, salt, 32)) as Buffer;

    if (currentHash.toString('hex') !== hash) {
      throw new BadRequestException('Invalid password');
    }

    return user;
  }
}
