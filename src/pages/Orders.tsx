import { useState } from 'react'
import { Search, Eye, Truck, CheckCircle } from 'lucide-react'

interface Order {
  id: string
  date: string
  customer: string
  products: string
  amount: number
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
}

const Orders = () => {
  const [orders] = useState<Order[]>([
    { id: '#12345', date: '2024-01-15', customer: 'Иван Иванов', products: 'Ноутбук MacBook Pro', amount: 24999000, status: 'delivered' },
    { id: '#12346', date: '2024-01-14', customer: 'Мария Петрова', products: 'iPhone 15 Pro', amount: 20999000, status: 'shipped' },
    { id: '#12347', date: '2024-01-14', customer: 'Алексей Сидоров', products: 'Наушники AirPods', amount: 2499000, status: 'processing' },
    { id: '#12348', date: '2024-01-13', customer: 'Елена Козлова', products: 'Планшет iPad', amount: 5999000, status: 'delivered' },
    { id: '#12349', date: '2024-01-13', customer: 'Дмитрий Смирнов', products: 'Футболка Nike', amount: 499000, status: 'pending' },
  ])

  const [searchTerm, setSearchTerm] = useState('')

  const filteredOrders = orders.filter(order =>
    order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.customer.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getStatusLabel = (status: Order['status']) => {
    const labels = {
      pending: 'Ожидает',
      processing: 'Обработка',
      shipped: 'В пути',
      delivered: 'Доставлен',
      cancelled: 'Отменен'
    }
    return labels[status]
  }

  const getStatusColor = (status: Order['status']) => {
    const colors = {
      pending: 'bg-gray-300 text-gray-800',
      processing: 'bg-gray-600 text-white',
      shipped: 'bg-gray-700 text-white',
      delivered: 'bg-gray-800 text-white',
      cancelled: 'bg-gray-200 text-gray-800'
    }
    return colors[status]
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Заказы</h1>
        <p className="text-sm sm:text-base text-gray-600 mt-1">Управление заказами клиентов</p>
      </div>

      {/* Статистика заказов */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
        {[
          { label: 'Новые', count: 12, color: 'bg-gray-300' },
          { label: 'В обработке', count: 8, color: 'bg-gray-600' },
          { label: 'В пути', count: 24, color: 'bg-gray-700' },
          { label: 'Доставлено', count: 156, color: 'bg-gray-800' },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded p-3 sm:p-4 border border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <p className="text-xs sm:text-sm text-gray-600 truncate">{stat.label}</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900 mt-1">{stat.count}</p>
              </div>
              <div className={`${stat.color} p-2 sm:p-3 rounded flex-shrink-0 ml-2`}>
                {stat.label === 'Доставлено' ? (
                  <CheckCircle className="h-4 w-4 sm:h-6 sm:w-6 text-white" />
                ) : (
                  <Truck className="h-4 w-4 sm:h-6 sm:w-6 text-white" />
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Поиск и фильтры */}
      <div className="bg-white rounded p-3 sm:p-4 border border-gray-200">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Поиск по ID заказа или клиенту..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-gray-400 text-sm sm:text-base"
            />
          </div>
          <select className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-gray-400 text-sm sm:text-base">
            <option>Все статусы</option>
            <option>Ожидает</option>
            <option>Обработка</option>
            <option>В пути</option>
            <option>Доставлен</option>
          </select>
          <select className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-gray-400 text-sm sm:text-base">
            <option>Все даты</option>
            <option>Сегодня</option>
            <option>Неделя</option>
            <option>Месяц</option>
          </select>
        </div>
      </div>

      {/* Мобильная версия - карточки */}
      <div className="block sm:hidden space-y-3">
        {filteredOrders.map((order) => (
          <div key={order.id} className="bg-white rounded border border-gray-200 p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">{order.id}</p>
                <p className="text-xs text-gray-500 mt-1">{order.date}</p>
              </div>
              <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded ml-2 flex-shrink-0 ${getStatusColor(order.status)}`}>
                {getStatusLabel(order.status)}
              </span>
            </div>
            <div className="space-y-2 text-sm mb-3">
              <div>
                <span className="text-gray-500">Клиент:</span>
                <span className="text-gray-900 ml-1">{order.customer}</span>
              </div>
              <div>
                <span className="text-gray-500">Товар:</span>
                <span className="text-gray-900 ml-1">{order.products}</span>
              </div>
              <div>
                <span className="text-gray-500">Сумма:</span>
                <span className="text-gray-900 font-medium ml-1">UZS {order.amount.toLocaleString()}</span>
              </div>
            </div>
            <div className="flex items-center justify-end pt-3 border-t border-gray-200">
              <button className="text-gray-700 hover:text-gray-900 p-2 hover:bg-gray-100 rounded transition-colors">
                <Eye className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Десктопная версия - таблица */}
      <div className="hidden sm:block bg-white rounded border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID заказа</th>
                <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Дата</th>
                <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Клиент</th>
                <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Товары</th>
                <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Сумма</th>
                <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Статус</th>
                <th className="px-4 lg:px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Действия</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-4 lg:px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{order.id}</td>
                  <td className="px-4 lg:px-6 py-4 whitespace-nowrap text-sm text-gray-700">{order.date}</td>
                  <td className="px-4 lg:px-6 py-4 whitespace-nowrap text-sm text-gray-700">{order.customer}</td>
                  <td className="px-4 lg:px-6 py-4 text-sm text-gray-700">{order.products}</td>
                  <td className="px-4 lg:px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    UZS {order.amount.toLocaleString()}
                  </td>
                  <td className="px-4 lg:px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded ${getStatusColor(order.status)}`}>
                      {getStatusLabel(order.status)}
                    </span>
                  </td>
                  <td className="px-4 lg:px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button className="text-gray-700 hover:text-gray-900 p-2 hover:bg-gray-100 rounded transition-colors">
                      <Eye className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Orders
