import Link from 'next/link';

export function AppSidebar() {
  return (
    <aside className="w-64 bg-gray-50 border-r p-4">
      <h1 className="text-lg font-bold mb-4">Каталог идей</h1>
      <nav className="flex flex-col gap-2">
        <Link href="/dashboard" className="text-blue-600 hover:underline">
          Мои идеи
        </Link>
        <Link href="/dashboard/settings" className="text-blue-600 hover:underline">
          Настройки
        </Link>
      </nav>
    </aside>
  );
}