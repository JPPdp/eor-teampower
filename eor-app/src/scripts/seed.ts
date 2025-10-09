import { PrismaClient, Role, EmploymentStatus, EmploymentType, PayFrequency } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function run() {
  const company = await prisma.company.upsert({
    where: { id: 'seed-company' },
    update: {},
    create: {
      id: 'seed-company',
      name: 'Acme Corp',
    },
  });

  const passwordHash = bcrypt.hashSync('Password123!', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      name: 'Admin User',
      passwordHash,
      role: Role.SUPER_ADMIN,
      isApproved: true,
      preferredLanguage: 'en',
      companyName: company.name,
      companyId: company.id,
    },
  });

  const employees = [
    {
      employmentId: 'E-1001',
      firstName: 'Jane',
      lastName: 'Doe',
      country: 'US',
      salaryMonthlyCents: 900000, // $9,000
      status: EmploymentStatus.ACTIVE,
      department: 'Engineering',
      title: 'Senior Engineer',
      payFrequency: PayFrequency.MONTHLY,
      employmentType: EmploymentType.EMPLOYEE,
    },
    {
      employmentId: 'C-2001',
      firstName: 'Juan',
      lastName: 'Dela Cruz',
      country: 'PH',
      salaryMonthlyCents: 250000,
      status: EmploymentStatus.ACTIVE,
      department: 'Design',
      title: 'UX Contractor',
      payFrequency: PayFrequency.SEMI_MONTHLY,
      employmentType: EmploymentType.CONTRACTOR,
    },
  ];

  for (const e of employees) {
    await prisma.employee.upsert({
      where: { employmentId: e.employmentId },
      update: {},
      create: { ...e, companyId: company.id },
    });
  }

  console.log('Seeded:', { company: company.name, admin: admin.email, employees: employees.length });
}

run()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
