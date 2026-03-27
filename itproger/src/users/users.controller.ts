/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  Controller,
  Get,
  NotFoundException,
  Param,
  Post,
  Query,
  Body,
  Put,
  Delete,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './create-users.dto';
import { AuthGuard } from './auth.guard';

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}
  @Get('')
  // getAllUsers(): { id: number; name: string; bio: string }[] {
  getAllUsers() {
    return this.usersService.getAllUsers();
  }
  @Get('search')
  findUsers(@Query('name') name: string, @Query('bio') bio: string): string {
    return `User with name ${name} and bio ${bio}`;
  }
  @Get(':id')
  @UseGuards(AuthGuard)
  getUserById(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.getUserById(id);
  }
  @Post()
  createUser(@Body() body: CreateUserDto) {
    return this.usersService.createUser(body);
  }
  @Put(':id')
  updateUser(@Param('id') id: string, @Body() body: any) {
    return 'Updated user';
  }
  @Delete(':id')
  deleteUser(@Param('id') id: string) {
    return `User with id ${id} deleted`;
  }
}
