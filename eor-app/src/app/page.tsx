export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[16px] row-start-2 items-center sm:items-start">
        <h1 className="text-3xl font-bold">EOR System</h1>
        <p className="text-gray-600 max-w-xl">Global employment, payroll, compliance, and benefits — in one platform.</p>
        <div className="flex gap-3">
          <a href="/register" className="px-4 py-2 rounded bg-black text-white">Register</a>
          <a href="/login" className="px-4 py-2 rounded border">Login</a>
          <a href="/dashboard/people" className="px-4 py-2 rounded border">Go to Dashboard</a>
        </div>
      </main>
    </div>
  );
}
