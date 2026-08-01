import {
  Injectable,
  UnauthorizedException,
  ConflictException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  // Register
  async register(data: any) {
    // Check Email
    const existingUser = await this.usersService.findByEmail(data.email);

    if (existingUser) {
      throw new ConflictException('Email already exists');
    }

    // Check Username
    const existingUsername = await this.usersService.findByUsername(
      data.username,
    );

    if (existingUsername) {
      throw new ConflictException('Username already exists');
    }

    // Hash Password
    const hashedPassword = await bcrypt.hash(data.password, 10);

    // Create User
    const user = await this.usersService.create({
      ...data,
      password: hashedPassword,
    });

    return {
      message: 'User registered successfully',
      user,
    };
  }

  // Login
  async login(email: string, password: string) {
    const user = await this.usersService.findByEmail(email);

    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const payload = {
      id: user._id,
      email: user.email,
      role: user.role,
    };

    const token = this.jwtService.sign(payload);

    return {
      access_token: token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    };
  }
}