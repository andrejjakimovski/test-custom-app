import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function addCar() {
  console.log('Running cron task at', new Date());

  try {
    // Generate a unique license plate with timestamp (last 6 digits)
    const timestamp = Date.now();
    const licensePlace = `__${timestamp.toString().slice(-6)}`;
    
    // Create the car record as specified
    const newCar = await prisma.car.create({
      data: {
        brand: new Date().toISOString(),
        licensePlace: licensePlace,
        year: 2025,
        fuelTypeId: 1, // Assuming Gasoline has ID 1
        driverName: "{YOUR NAME}",
      },
    });

    console.log('✅ Successfully added car:', newCar);
    console.log('🚗 Car ID:', newCar.id);
    console.log('🏷️  Brand:', newCar.brand);
    console.log('🔢 License Plate:', newCar.licensePlace);
  } catch (error) {
    console.error('❌ Error adding car:', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

// Run the job
addCar().catch(console.error);

