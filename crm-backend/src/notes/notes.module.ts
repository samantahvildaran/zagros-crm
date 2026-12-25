import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserNote } from './entities/note.entity';
import { NotesController } from './notes.controller';
import { NotesService } from './notes.service';
@Module({
  imports: [
    TypeOrmModule.forFeature([UserNote]),
    JwtModule.register({ secret: process.env.JWT_SECRET }),
  ],
  controllers: [NotesController],
  providers: [NotesService],
})
export class NotesModule {}
