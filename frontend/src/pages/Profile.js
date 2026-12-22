import { useApp } from '../store/AppContext';

export function Profile() {
  const { user } = useApp();

  if (!user) {
    return (
      <div className="max-w-xl mx-auto py-12 text-center">
        <h2 className="text-xl font-bold text-gray-900 mb-2">Profile</h2>
        <p className="text-gray-500">Please sign in to view your profile</p>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto py-8">
      <div className="bg-white rounded-xl shadow border border-gray-200 p-8">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
            {user.username.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">{user.fullName || user.username}</h2>
            <p className="text-gray-500">@{user.username}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 text-sm">
          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
            <p className="text-gray-500 uppercase font-semibold text-xs mb-1">Email</p>
            <p className="text-gray-900">{user.email}</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
            <p className="text-gray-500 uppercase font-semibold text-xs mb-1">Member Since</p>
            <p className="text-gray-900">{new Date().toLocaleDateString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
