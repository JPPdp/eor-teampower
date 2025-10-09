import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const { name, email, password, companyName, preferredLanguage } = await req.json();
    if (!name || !email || !password || !companyName) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json({ error: 'Email already registered' }, { status: 409 });
    }

    const passwordHash = bcrypt.hashSync(password, 10);

    const company = await prisma.company.create({ data: { name: companyName } });

    const user = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
        companyName,
        preferredLanguage: preferredLanguage || 'en',
        companyId: company.id,
        isApproved: true,
      },
    });

    const loginLink = new URL('/login', req.url).toString();
    const subject = `Welcome to Your Company Name`;
    const body = [
      `Hello ${user.name},`,
      '',
      `Welcome to Your Company Name! Your account has been set up successfully.`,
      `You can log in anytime using the link below:`,
      `👉 ${loginLink}`,
      '',
      `If you have any questions or need assistance, our team is always here to help.`,
      '',
      `Best regards,`,
      `The Your Company Name EOR Team`,
    ].join('\n');
    console.log(`[Signup Email]\nSubject: ${subject}\nTo: ${user.email}\n\n${body}`);

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
