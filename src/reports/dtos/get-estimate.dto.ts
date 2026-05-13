import {
  IsNotEmpty,
  IsNumber,
  IsString,
  Min,
  Max,
  IsLongitude,
  IsLatitude,
} from 'class-validator';
import { Transform } from 'class-transformer';

export class GetEstimateDto {
  @IsString()
  @IsNotEmpty()
  make: string;

  @IsString()
  @IsNotEmpty()
  model: string;

  @IsNumber()
  @IsNotEmpty()
  @Min(1930)
  @Max(new Date().getFullYear() + 1)
  @Transform(({ value }) => parseInt(value))
  year: number;

  @IsNumber()
  @IsNotEmpty()
  @IsLongitude()
  @Transform(({ value }) => parseFloat(value))
  lng: number;

  @IsNumber()
  @IsNotEmpty()
  @IsLatitude()
  @Transform(({ value }) => parseFloat(value))
  lat: number;

  @IsNumber()
  @IsNotEmpty()
  @Min(0)
  @Max(1_000_000)
  @Transform(({ value }) => parseInt(value))
  mileage: number;
}
