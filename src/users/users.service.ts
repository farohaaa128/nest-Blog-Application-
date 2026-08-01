import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './schemas/user.schema';
import { UploadService } from '../common/upload/upload.service';


@Injectable()
export class UsersService {

constructor(
  @InjectModel(User.name)
  private userModel: Model<UserDocument>,

  private uploadService: UploadService,
) {}


// Get All Users
async findAll(){

 return this.userModel.find().select('-password');

}

// Create User
async create(data: any) {

  const user = new this.userModel(data);

  return user.save();

}

// Get User By ID
async findById(id:string){

 const user = await this.userModel
 .findById(id)
 .select('-password');


 if(!user)
  throw new NotFoundException('User not found');


 return user;

}



// Find By Email (Auth)
async findByEmail(email:string){

 return this.userModel.findOne({email});

}

async findByUsername(username: string) {
  return this.userModel.findOne({ username });
}

// Update User
async update(
 id:string,
 data:any
){

 const user = await this.userModel
 .findByIdAndUpdate(
  id,
  data,
  {
   new:true
  }
 )
 .select('-password');


 if(!user)
  throw new NotFoundException('User not found');


 return user;

}

// Upload Profile Image
async uploadProfile(
  id: string,
  file: Express.Multer.File,
) {
  const imageUrl = await this.uploadService.upload(file);

  const user = await this.userModel.findByIdAndUpdate(
    id,
    {
      profileImage: imageUrl,
    },
    {
      new: true,
    },
  );

  if (!user) {
    throw new NotFoundException('User not found');
  }

  return user;
}


// Delete User
async remove(id:string){

 const user =
 await this.userModel.findByIdAndDelete(id);


 if(!user)
  throw new NotFoundException('User not found');


 return {
  message:'User deleted successfully'
 };

}



}