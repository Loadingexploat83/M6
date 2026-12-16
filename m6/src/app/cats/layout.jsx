import Link from 'next/link';

export default function CatsLayout({ children }) {
  return (
    <div className="space-y-6">
      <nav>
        <Link
          href="/"
          className="inline-flex items-center text-sm font-medium text-amber-700 hover:text-amber-900"
        >
          ← Volver al muro de gatitos
        </Link>
      </nav>
      <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-stone-200">
        {children}
      </div>
    </div>
  );
}
