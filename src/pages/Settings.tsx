export function Settings() {
  return (
    <div className="p-8 lg:p-10">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Settings</h1>
        <p className="mt-1 text-gray-500">Workspace preferences and account controls</p>
      </header>

      <div className="max-w-xl rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold text-gray-900">Workspace</h2>
        <p className="mt-2 text-sm text-gray-500">
          This demo focuses on deals, splits, and collaborators. Extend this screen for profile,
          notifications, and integrations.
        </p>
        <div className="mt-6 space-y-4">
          <label className="block text-sm font-medium text-gray-700">
            Workspace name
            <input
              defaultValue="CreatorOS"
              className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2 outline-none ring-[#7C3AED] focus:ring-2"
            />
          </label>
          <label className="block text-sm font-medium text-gray-700">
            Default currency
            <select className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2 outline-none ring-[#7C3AED] focus:ring-2">
              <option>USD</option>
              <option>EUR</option>
              <option>GBP</option>
            </select>
          </label>
        </div>
      </div>
    </div>
  );
}
