import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Query,
  Body,
} from '@nestjs/common';
import { CreateUserDto } from './dtos/create-user.dto';

@Controller('auth')
export class UsersController {
  @Post('signup')
  signup(@Body() body: CreateUserDto) {
    return `Signup endpoint with email: ${body.email} and password: ${body.password}`;
  }

  @Get('/:id')
  getUser() {
    return 'Get user endpoint';
  }

  @Get()
  getUsers(@Query('email') email: string) {
    return `Get users endpoint with email: ${email}`;
  }

  @Patch('/:id')
  updateUser(@Body() body: any) {
    return 'Update user endpoint';
  }

  @Delete('/:id')
  deleteUser() {}
}
