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
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Заказы</h1>
          <p className="text-gray-600 mt-1">Управление заказами клиентов</p>
        </div>
      </div>

      {/* Статистика заказов */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Новые', count: 12, color: 'bg-gray-300' },
          { label: 'В обработке', count: 8, color: 'bg-gray-600' },
          { label: 'В пути', count: 24, color: 'bg-gray-700' },
          { label: 'Доставлено', count: 156, color: 'bg-gray-800' },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded p-4 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.count}</p>
              </div>
              <div className={`${stat.color} p-3 rounded`}>
                {stat.label === 'Доставлено' ? (
                  <CheckCircle className="h-6 w-6 text-white" />
                ) : (
                  <Truck className="h-6 w-6 text-white" />
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Поиск и фильтры */}
      <div className="bg-white rounded p-4 border border-gray-200">
        <div className="flex items-center space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Поиск по ID заказа или клиенту..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-gray-400"
            />
          </div>
          <select className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-gray-400">
            <option>Все статусы</option>
            <option>Ожидает</option>
            <option>Обработка</option>
            <option>В пути</option>
            <option>Доставлен</option>
          </select>
          <select className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-gray-400">
            <option>Все даты</option>
            <option>Сегодня</option>
            <option>Неделя</option>
            <option>Месяц</option>
          </select>
        </div>
      </div>

      {/* Таблица заказов */}
      <div className="bg-white rounded border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID заказа</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Дата</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Клиент</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Товары</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Сумма</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Статус</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Действия</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{order.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{order.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{order.customer}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{order.products}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    UZS {order.amount.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded ${getStatusColor(order.status)}`}>
                      {getStatusLabel(order.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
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
