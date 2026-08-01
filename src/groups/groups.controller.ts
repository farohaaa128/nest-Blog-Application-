import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';

import { GroupsService } from './groups.service';
import { JwtAuthGuard } from '../common/guards/jwt.auth.guard';

@Controller('groups')
@UseGuards(JwtAuthGuard)
export class GroupsController {
  constructor(
    private readonly groupsService: GroupsService,
  ) {}

  @Post()
  create(@Body() data: any) {
    return this.groupsService.create(data);
  }

  @Get()
  findAll() {
    return this.groupsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.groupsService.findById(id);
  }

  @Patch(':id/add-user')
  addUser(
    @Param('id') id: string,
    @Body('userId') userId: string,
  ) {
    return this.groupsService.addMember(id, userId);
  }

  @Patch(':id/remove-user')
  removeUser(
    @Param('id') id: string,
    @Body('userId') userId: string,
  ) {
    return this.groupsService.removeMember(id, userId);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.groupsService.delete(id);
  }
}