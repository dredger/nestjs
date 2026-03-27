import { IsString, MinLength, MaxLength } from 'class-validator';
export class CreateUserDto {
  @IsString({ message: 'Name must be a string' })
  @MinLength(3, { message: 'Name must be at least 3 characters long' })
  @MaxLength(100, { message: 'Name must be at most 100 characters long' })
  name: string;

  @IsString({ message: 'Bio must be a string' })
  @MinLength(5, { message: 'Bio must be at least 5 characters long' })
  bio: string;
}
