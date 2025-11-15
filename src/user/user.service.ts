import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UserService {
  users = [
    {
      id: 1,
      username: 'user1',
      email: 'user1@example.com',
      password: 'hashed_password_1',
    },
    {
      id: 2,
      username: 'user2',
      email: 'user2@example.com',
      password: 'hashed_password_2',
    },
    {
      id: 3,
      username: 'user3',
      email: 'user3@example.com',
      password: 'hashed_password_3',
    },
    {
      id: 4,
      username: 'user4',
      email: 'user4@example.com',
      password: 'hashed_password_4',
    },
  ];

  findAll() {
    return this.users;
  }

  findById(id: number) {
    const user = this.users.find((user) => user.id === id);

    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }
    return user;
  }

  createUser(dto: CreateUserDto) {
    const newUser = {
      id: this.users.length + 1,
      username: dto.username,
      email: dto.email,
      password: dto.password,
    };
    this.users.push(newUser);

    return true;
  }
}
