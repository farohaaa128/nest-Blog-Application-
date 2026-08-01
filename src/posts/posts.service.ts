import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Post, PostDocument } from './schemas/post.schema';

@Injectable()
export class PostsService {
  constructor(
    @InjectModel(Post.name)
    private postModel: Model<PostDocument>,
  ) {}

  // Create Post
  async create(data: any) {
    const post = new this.postModel(data);
    return post.save();
  }

  // Get All Posts
  async findAll() {
    return this.postModel
      .find()
      .populate('author', 'username email')
      .populate('group', 'name')
      .sort({ createdAt: -1 });
  }

  // Get Post By ID
  async findById(id: string) {
    const post = await this.postModel
      .findById(id)
      .populate('author', 'username email')
      .populate('group', 'name');

    if (!post) {
      throw new NotFoundException('Post not found');
    }

    return post;
  }

  // Get User Posts
  async findUserPosts(userId: string) {
    return this.postModel
      .find({ author: userId })
      .sort({ createdAt: -1 });
  }

  // Update Post
  async update(
    id: string,
    data: any,
    user: any,
  ) {
    const post = await this.postModel.findById(id);

    if (!post) {
      throw new NotFoundException('Post not found');
    }

    if (
      post.author.toString() !== user.id &&
      user.role !== 'SUPER_ADMIN'
    ) {
      throw new ForbiddenException(
        'You are not allowed to update this post',
      );
    }

    return this.postModel.findByIdAndUpdate(
      id,
      data,
      { new: true },
    );
  }

  // Delete Post
  async remove(
    id: string,
    user: any,
  ) {
    const post = await this.postModel.findById(id);

    if (!post) {
      throw new NotFoundException('Post not found');
    }

    if (
      post.author.toString() !== user.id &&
      user.role !== 'SUPER_ADMIN'
    ) {
      throw new ForbiddenException(
        'You are not allowed to delete this post',
      );
    }

    await post.deleteOne();

    return {
      message: 'Post deleted successfully',
    };
  }
}