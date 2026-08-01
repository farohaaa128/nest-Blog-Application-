import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import {
  Group,
  GroupDocument,
} from './schemas/group.schema';

@Injectable()
export class GroupsService {
  constructor(
    @InjectModel(Group.name)
    private groupModel: Model<GroupDocument>,
  ) {}

  async create(data: any) {
    const group = new this.groupModel(data);
    return group.save();
  }

  async findAll() {
    return this.groupModel
      .find()
      .populate('admins', 'username email')
      .populate('members', 'username email');
  }

  async findById(id: string) {
    const group = await this.groupModel
      .findById(id)
      .populate('admins', 'username email')
      .populate('members', 'username email');

    if (!group) {
      throw new NotFoundException('Group not found');
    }

    return group;
  }

  async addMember(id: string, userId: string) {
    return this.groupModel.findByIdAndUpdate(
      id,
      {
        $addToSet: {
          members: userId,
        },
      },
      { new: true },
    );
  }

  async removeMember(id: string, userId: string) {
    return this.groupModel.findByIdAndUpdate(
      id,
      {
        $pull: {
          members: userId,
        },
      },
      { new: true },
    );
  }

  async delete(id: string) {
    return this.groupModel.findByIdAndDelete(id);
  }
}