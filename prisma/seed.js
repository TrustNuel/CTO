const { PrismaClient, Prisma } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  const providerEmail = 'provider@example.com';

  const providerUser = await prisma.user.upsert({
    where: { email: providerEmail },
    update: {},
    create: {
      name: 'Acme Services',
      email: providerEmail,
      passwordHash: 'test-password-hash',
      role: 'PROVIDER',
      serviceProvider: {
        create: {
          businessName: 'Acme Services',
          description: 'Seeded provider for local testing',
          location: 'Remote',
          verified: true,
          settings: {
            create: {
              availabilityJson: { timezone: 'UTC', weekly: [] },
              pricingConfigJson: { currency: 'USD' },
              aiPromptCustom: 'You are a helpful service provider assistant.'
            }
          },
          services: {
            create: {
              name: 'Initial Consultation',
              description: 'A 30 minute consultation',
              basePrice: new Prisma.Decimal('99.00'),
              priceRulesJson: { durationMinutes: 30 }
            }
          }
        }
      }
    },
    include: {
      serviceProvider: {
        include: {
          services: true,
          settings: true
        }
      }
    }
  });

  console.log('Seeded provider user:', providerUser.email);
  console.log('Seeded provider id:', providerUser.serviceProvider?.id);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
