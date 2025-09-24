import {
  IsNotEmpty,
  IsString,
  IsObject,
  IsDateString,
  MinLength,
} from 'class-validator';

export class CreateEventDto {
  @IsNotEmpty({ message: 'patientId is required' })
  @IsString({ message: 'patientId must be a string' })
  patientId: string;

  @IsNotEmpty({ message: 'type is required' })
  @IsString({ message: 'type must be a string' })
  @MinLength(2, { message: 'type must be at least 2 characters long' })
  type: string;

  @IsNotEmpty({ message: 'data is required' })
  @IsObject({ message: 'data must be an object' })
  data: Record<string, any>;

  @IsNotEmpty({ message: 'ts is required' })
  @IsDateString({}, { message: 'ts must be a valid ISO date string' })
  ts: string;
}
