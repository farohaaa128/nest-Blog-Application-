import {
 Controller,
 Get,
 Param,
 Patch,
 Delete,
 Body
} from '@nestjs/common';


import { UsersService } from './users/users.service';



@Controller('users')

export class UsersController {


constructor(
private usersService:UsersService
){}



@Get()

findAll(){

 return this.usersService.findAll();

}




@Get(':id')

findOne(
 @Param('id') id:string
){

 return this.usersService.findById(id);

}





@Patch(':id')

update(

@Param('id') id:string,

@Body() body:any

){

return this.usersService.update(
 id,
 body
);

}





@Delete(':id')

remove(

@Param('id') id:string

){

return this.usersService.remove(id);

}



}