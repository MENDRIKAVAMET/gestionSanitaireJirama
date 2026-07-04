import { IsString, IsNotEmpty, IsInt, IsOptional } from 'class-validator';

export class CreateDeclarationDto {
  @IsInt()
  superieurId!: number;

  @IsString()
  @IsNotEmpty()
  symptomes!: string;

  @IsString()
  @IsOptional()
  description?: string;
}