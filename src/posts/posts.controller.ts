import {
  Controller,
  Get,
  Post as HttpPost,
  Body,
  Param,
  Patch,
  Delete,
  Req,
  UseGuards,
} from '@nestjs/common';

import { PostsService } from './posts.service';
import { JwtAuthGuard } from '../common/guards/jwt.auth.guard';

@Controller('posts')
@UseGuards(JwtAuthGuard)
export class PostsController {
  constructor(
    private readonly postsService: PostsService,
  ) {}

  @HttpPost()
  create(
    @Body() data: any,
    @Req() req: any,
  ) {
    return this.postsService.create({
      ...data,
      author: req.user.id,
    });
  }

  @Get()
  findAll() {
    return this.postsService.findAll();
  }

  @Get('user/:id')
  findUserPosts(
    @Param('id') id: string,
  ) {
    return this.postsService.findUserPosts(id);
  }

  @Get(':id')
  findOne(
    @Param('id') id: string,
  ) {
    return this.postsService.findById(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() data: any,
    @Req() req: any,
  ) {
    return this.postsService.update(
      id,
      data,
      req.user,
    );
  }

  @Delete(':id')
  remove(
    @Param('id') id: string,
    @Req() req: any,
  ) {
    return this.postsService.remove(
      id,
      req.user,
    );
  }
}