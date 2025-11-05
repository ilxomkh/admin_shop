import { Link, useLocation } from 'react-router-dom'
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  FolderTree,
  ShoppingBag
} from 'lucide-react'

const Sidebar = () => {
  const location = useLocation()

  const menuItems = [
    { path: '/', icon: LayoutDashboard, label: 'Дашборд' },
    { path: '/products', icon: Package, label: 'Товары' },
    { path: '/orders', icon: ShoppingCart, label: 'Заказы' },
    { path: '/customers', icon: Users, label: 'Клиенты' },
    { path: '/categories', icon: FolderTree, label: 'Категории' },
  ]

  const isActive = (path: string) => {
    return location.pathname === path
  }

  return (
    <div className="w-64 bg-gray-900 text-white flex flex-col">
      <div className="p-6 border-b border-gray-800">
        <div className="flex items-center space-x-3">
          <ShoppingBag className="h-8 w-8 text-gray-400" />
          <h1 className="text-xl font-bold">Админ панель</h1>
        </div>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon
          const active = isActive(item.path)
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center space-x-3 px-4 py-3 rounded transition-colors ${
                active
                  ? 'bg-gray-800 text-white'
                  : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          )
        })}
      </nav>
      <div className="p-4 border-t border-gray-800">
        <div className="text-sm text-gray-500">
          <p>Версия 1.0.0</p>
        </div>
      </div>
    </div>
  )
}

export default Sidebar
