import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { PostsModule } from './posts/posts.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { GroupsModule } from './groups/groups.module';



@Module({

  imports: [

    ConfigModule.forRoot({
      isGlobal: true
    }),


    MongooseModule.forRootAsync({

      imports: [ConfigModule],

      inject: [ConfigService],

      useFactory: (config: ConfigService) => ({

        uri: config.get<string>('MONGO_URI')

      })

    }),


    UsersModule,
    PostsModule,
    AuthModule,
    GroupsModule,

  ]

})


export class AppModule {}