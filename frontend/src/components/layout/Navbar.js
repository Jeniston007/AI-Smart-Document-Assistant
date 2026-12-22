import { Link } from 'react-router-dom';
import { LayoutDashboard, Upload, Search, User, LogOut, Settings, FileText } from 'lucide-react';
import { useApp } from '../store/AppContext';

export function Navbar() {
  const { user, setNotification } = useApp();

  const handleLogout = () => {
    localStorage.removeItem('asd_user');
    localStorage.removeItem('asd_documents');
    setNotification('Logged out successfully', 'success');
  };

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
              <FileText size={20} />
            </div>
            <Link to="/" className="text-xl font-bold text-gray-900 tracking-tight">
              AI Smart Doc
            </Link>
          </div>
          <div className="flex items-center gap-4">
            {user ? (
              <>
                <div className="hidden md:block">
                  <Link
                    to="/profile"
                    className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg transition"
                  >
                    <User className="w-4 h-4" />
                    {user.fullName || user.username}
                  </Link>
                </div>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition border border-red-200"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                >
                  Sign in
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition"
                >
                  Get started
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export function Sidebar() {
  return (
    <aside className="hidden lg:flex lg:w-64 flex-col border-r border-gray-200 bg-white h-screen">
      <div className="p-6">
        <nav className="space-y-2">
          <NavItem href="/" icon={<LayoutDashboard size={20} />}>Dashboard</NavItem>
          <NavItem href="/documents" icon={<FileText size={20} />}>Documents</NavItem>
          <NavItem href="/upload" icon={<Upload size={20} />}>Upload Document</NavItem>
          <NavItem href="/search" icon={<Search size={20} />}>Search</NavItem>
          <NavItem href="/settings" icon={<Settings size={20} />}>Settings</NavItem>
        </nav>
      </div>
    </aside>
  );
}

function NavItem({ children, icon, href }) {
  return (
    <Link to={href} className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg transition border border-transparent">
      {icon}
      <span className="text-sm font-medium">{children}</span>
    </Link>
  );
}
