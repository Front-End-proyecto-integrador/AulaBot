export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-3 flex justify-between items-center text-sm">
      <span className="font-semibold text-gray-700">Sistema Aulabot</span>
      <div className="flex items-center gap-3">
        <span className="text-xs text-gray-500">Admin User</span>
        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
          A
        </div>
      </div>
    </header>
  );
}