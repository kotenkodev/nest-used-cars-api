import { Test } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { UsersService } from './users.service';
import { User } from './user.entity';
import { BadRequestException } from '@nestjs/common';
import { randomBytes, scrypt as _scrypt } from 'crypto';
import { promisify } from 'util';

const scrypt = promisify(_scrypt);

describe('AuthService', () => {
  let service: AuthService = null;
  let fakeUsersService: Partial<UsersService>;

  beforeEach(async () => {
    const users: User[] = [];
    fakeUsersService = {
      findAll: (email: string) =>
        Promise.resolve(users.filter((u) => u.email === email)),
      create: (email: string, password: string) => {
        const user = {
          id: Math.floor(Math.random() * 999999),
          email,
          password,
        } as User;
        users.push(user);
        return Promise.resolve(user);
      },
    };

    const module = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: UsersService, useValue: fakeUsersService },
      ],
    }).compile();

    service = module.get(AuthService);
  });

  it('can create an instance of auth service', async () => {
    expect(service).toBeDefined();
  });

  it('creates a new user with a salted and hashed password', async () => {
    const user = await service.signup('gdfkj@gmail.com', 'password');
    expect(user.password).not.toBe('password');

    const [salt, hash] = user.password.split('.');
    expect(salt).toBeDefined();
    expect(hash).toBeDefined();
    expect(user).toBeDefined();
  });

  it('throws an error if user signs up with email that is in use', async () => {
    fakeUsersService.findAll = () =>
      Promise.resolve([{ id: 1, email: 'test@gmail.com' } as User]);

    await expect(service.signup('test@gmail.com', 'password')).rejects.toThrow(
      'Email in use',
    );
  });

  it('throws if signin is called with an unused email', async () => {
    await expect(
      service.signin('asdflkj@asdlfkj.com', 'passdflkj'),
    ).rejects.toThrow('User not found');
  });

  it('throws if an invalid password is provided', async () => {
    fakeUsersService.findAll = () =>
      Promise.resolve([
        { email: 'asdf@asdf.com', password: 'laskdjf' } as User,
      ]);

    await expect(
      service.signin('laskdjf@alskdfj.com', 'passowrd'),
    ).rejects.toThrow(BadRequestException);
  });

  it('returns a user if correct email and password are provided', async () => {
    await service.signup('test@test.com', 'mypass');
    const user = await service.signin('test@test.com', 'mypass');

    expect(user).toBeDefined();
  });

  it('throws an error if user signs up with email that is already in use', async () => {
    await service.signup('test1@test.com', 'mypass');
    await expect(service.signup('test1@test.com', 'mypass')).rejects.toThrow(
      'Email in use',
    );
  });
});
