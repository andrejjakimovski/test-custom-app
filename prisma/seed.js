import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Create Fuel Types
  const gasoline = await prisma.carFuelType.create({
    data: {
      name: 'Gasoline',
    },
  });

  const diesel = await prisma.carFuelType.create({
    data: {
      name: 'Diesel',
    },
  });

  const electric = await prisma.carFuelType.create({
    data: {
      name: 'Electric',
    },
  });

  const hybrid = await prisma.carFuelType.create({
    data: {
      name: 'Hybrid',
    },
  });

  console.log('✅ Created 4 fuel types');

  // Create Cars
  await prisma.car.create({
    data: {
      brand: 'Toyota',
      licensePlace: 'ABC-123',
      year: 2020,
      fuelTypeId: gasoline.id,
      driverName: 'John Doe',
    },
  });

  await prisma.car.create({
    data: {
      brand: 'Tesla',
      licensePlace: 'XYZ-789',
      year: 2022,
      fuelTypeId: electric.id,
      driverName: 'Jane Smith',
    },
  });

  await prisma.car.create({
    data: {
      brand: 'BMW',
      licensePlace: 'DEF-456',
      year: 2021,
      fuelTypeId: diesel.id,
      driverName: 'Michael Johnson',
    },
  });

  await prisma.car.create({
    data: {
      brand: 'Honda',
      licensePlace: 'GHI-321',
      year: 2023,
      fuelTypeId: hybrid.id,
      driverName: 'Sarah Williams',
    },
  });

  await prisma.car.create({
    data: {
      brand: 'Ford',
      licensePlace: 'JKL-654',
      year: 2019,
      fuelTypeId: gasoline.id,
      driverName: null, // Optional field - no driver assigned
    },
  });

  console.log('✅ Created 5 cars');
  console.log('🎉 Database seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

