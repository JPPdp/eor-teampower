import Link from 'next/link';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen grid grid-cols-[240px_1fr]">
      <aside className="border-r p-4 space-y-6">
        <div className="text-lg font-semibold">EOR Portal</div>
        <nav className="space-y-2 text-sm">
          <div className="font-medium text-gray-500">People</div>
          <ul className="space-y-1">
            <li><Link href="/dashboard/people" className="hover:underline">List</Link></li>
            <li><span className="text-gray-400">Onboarding</span></li>
            <li><span className="text-gray-400">Offboarding</span></li>
          </ul>
          <div className="font-medium text-gray-500 pt-4">Management</div>
          <ul className="space-y-1">
            <li><span className="text-gray-400">Compensation</span></li>
            <li><span className="text-gray-400">Benefits</span></li>
            <li><span className="text-gray-400">Time Off</span></li>
            <li><span className="text-gray-400">Holidays</span></li>
            <li><span className="text-gray-400">Cost Calculator</span></li>
          </ul>
          <div className="font-medium text-gray-500 pt-4">Payments</div>
          <ul className="space-y-1">
            <li><span className="text-gray-400">Payroll</span></li>
            <li><span className="text-gray-400">Contractors</span></li>
            <li><span className="text-gray-400">Service Invoices</span></li>
          </ul>
        </nav>
      </aside>
      <div className="flex flex-col min-h-screen">
        <header className="border-b p-4 flex items-center gap-4">
          <form action="/dashboard/people" method="get" className="flex items-center gap-2">
            <input name="q" placeholder="Search..." className="border rounded px-3 py-2 w-80" />
            <button className="border px-3 py-2 rounded">Search</button>
          </form>
          <div className="ml-auto flex items-center gap-4 text-sm">
            <Link href="/dashboard/profile" className="hover:underline">Profile</Link>
            <Link href="/help" className="hover:underline">Help</Link>
            <form action="/api/auth/logout" method="post">
              <button className="text-red-600">Logout</button>
            </form>
          </div>
        </header>
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
