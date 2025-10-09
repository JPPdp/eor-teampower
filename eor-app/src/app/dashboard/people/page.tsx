import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function PeoplePage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const sp = await searchParams;
  const q = (sp?.q ?? '').trim();
  const where = q
    ? {
        OR: [
          { firstName: { contains: q } },
          { lastName: { contains: q } },
          { employmentId: { contains: q } },
          { country: { contains: q } },
          { department: { contains: q } },
          { title: { contains: q } },
        ],
      }
    : undefined;

  const [activeCount, contractorCount, inactiveCount, people] = await Promise.all([
    prisma.employee.count({ where: { status: 'ACTIVE' } }),
    prisma.employee.count({ where: { employmentType: 'CONTRACTOR' } }),
    prisma.employee.count({ where: { status: 'INACTIVE' } }),
    prisma.employee.findMany({ where, orderBy: { createdAt: 'desc' } }),
  ]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <div className="border rounded p-4"><div className="text-sm text-gray-500">Active Employees</div><div className="text-2xl font-semibold">{activeCount}</div></div>
        <div className="border rounded p-4"><div className="text-sm text-gray-500">Contractors</div><div className="text-2xl font-semibold">{contractorCount}</div></div>
        <div className="border rounded p-4"><div className="text-sm text-gray-500">Inactive Personnel</div><div className="text-2xl font-semibold">{inactiveCount}</div></div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b">
              <th className="p-2">Name</th>
              <th className="p-2">Employment ID</th>
              <th className="p-2">Country</th>
              <th className="p-2">Salary/Month</th>
              <th className="p-2">Status</th>
              <th className="p-2">Department</th>
              <th className="p-2">Title</th>
              <th className="p-2">Pay Frequency</th>
            </tr>
          </thead>
          <tbody>
            {people.map((p) => (
              <tr key={p.id} className="border-b hover:bg-gray-50">
                <td className="p-2">{p.firstName} {p.lastName}</td>
                <td className="p-2">{p.employmentId}</td>
                <td className="p-2">{p.country}</td>
                <td className="p-2">{(p.salaryMonthlyCents / 100).toLocaleString(undefined, { style: 'currency', currency: 'USD' })}</td>
                <td className="p-2">{p.status}</td>
                <td className="p-2">{p.department || '-'}</td>
                <td className="p-2">{p.title || '-'}</td>
                <td className="p-2">{p.payFrequency}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
