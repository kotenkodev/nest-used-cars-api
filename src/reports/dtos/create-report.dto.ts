import {
  IsNotEmpty,
  IsNumber,
  IsString,
  Min,
  Max,
  IsLongitude,
  IsLatitude,
} from 'class-validator';

export class CreateReportDto {
  @IsNumber()
  @IsNotEmpty()
  @Min(0)
  @Max(1_000_000_000)
  price: number;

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
  year: number;

  @IsNumber()
  @IsNotEmpty()
  @IsLongitude()
  lng: number;

  @IsNumber()
  @IsNotEmpty()
  @IsLatitude()
  lat: number;

  @IsNumber()
  @IsNotEmpty()
  @Min(0)
  @Max(1_000_000)
  mileage: number;
}
