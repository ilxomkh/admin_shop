import { ShoppingCart, Users, DollarSign, Package, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const Dashboard = () => {
  const stats = [
    {
      title: 'Общая выручка',
      value: 'UZS 554,895,000',
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
      color: 'bg-gray-800'
    },
    {
      title: 'Заказы',
      value: '1,234',
      change: '+8.2%',
      trend: 'up',
      icon: ShoppingCart,
      color: 'bg-gray-700'
    },
    {
      title: 'Клиенты',
      value: '5,678',
      change: '+5.1%',
      trend: 'up',
      icon: Users,
      color: 'bg-gray-600'
    },
    {
      title: 'Товары',
      value: '2,345',
      change: '-2.3%',
      trend: 'down',
      icon: Package,
      color: 'bg-gray-700'
    },
  ]

  // Мок данные для последних 7 дней
  const salesData = [
    { date: 'Пн', sales: 45000000 },
    { date: 'Вт', sales: 52000000 },
    { date: 'Ср', sales: 48000000 },
    { date: 'Чт', sales: 61000000 },
    { date: 'Пт', sales: 55000000 },
    { date: 'Сб', sales: 68000000 },
    { date: 'Вс', sales: 72000000 },
  ]

  const recentOrders = [
    { id: '#12345', customer: 'Иван Иванов', product: 'Ноутбук MacBook Pro', amount: 'UZS 24,999,000', status: 'Доставлен' },
    { id: '#12346', customer: 'Мария Петрова', product: 'iPhone 15 Pro', amount: 'UZS 20,999,000', status: 'В пути' },
    { id: '#12347', customer: 'Алексей Сидоров', product: 'Наушники AirPods', amount: 'UZS 2,499,000', status: 'Обработка' },
    { id: '#12348', customer: 'Елена Козлова', product: 'Планшет iPad', amount: 'UZS 5,999,000', status: 'Доставлен' },
  ]

  const formatCurrency = (value: number) => {
    return `UZS ${value.toLocaleString()}`
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Дашборд</h1>
        <p className="text-sm sm:text-base text-gray-600 mt-1">Обзор статистики и активности магазина</p>
      </div>

      {/* Статистика */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.title} className="bg-white rounded p-4 sm:p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm text-gray-600 mb-1 truncate">{stat.title}</p>
                  <p className="text-xl sm:text-2xl font-bold text-gray-900 truncate">{stat.value}</p>
                  <div className="flex items-center mt-2">
                    {stat.trend === 'up' ? (
                      <ArrowUpRight className="h-3 w-3 sm:h-4 sm:w-4 text-gray-700 mr-1 flex-shrink-0" />
                    ) : (
                      <ArrowDownRight className="h-3 w-3 sm:h-4 sm:w-4 text-gray-700 mr-1 flex-shrink-0" />
                    )}
                    <span className="text-xs sm:text-sm text-gray-700">
                      {stat.change}
                    </span>
                    <span className="text-xs sm:text-sm text-gray-500 ml-1 hidden sm:inline">за месяц</span>
                  </div>
                </div>
                <div className={`${stat.color} p-2 sm:p-3 rounded flex-shrink-0 ml-2`}>
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* График и таблица */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        <div className="lg:col-span-2 bg-white rounded p-4 sm:p-6 border border-gray-200">
          <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">Продажи за последние 7 дней</h2>
          <div className="w-full" style={{ height: '200px', minHeight: '200px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={salesData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis 
                  dataKey="date" 
                  stroke="#6b7280"
                  style={{ fontSize: '10px' }}
                  tick={{ fill: '#6b7280' }}
                />
                <YAxis 
                  stroke="#6b7280"
                  style={{ fontSize: '10px' }}
                  tick={{ fill: '#6b7280' }}
                  tickFormatter={(value) => `${(value / 1000000).toFixed(0)}M`}
                  width={40}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '4px',
                    padding: '8px',
                    fontSize: '12px'
                  }}
                  labelStyle={{ color: '#374151', fontWeight: '600', marginBottom: '4px' }}
                  formatter={(value: number) => formatCurrency(value)}
                />
                <Line 
                  type="monotone" 
                  dataKey="sales" 
                  stroke="#111827" 
                  strokeWidth={2}
                  dot={{ fill: '#111827', r: 3 }}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded p-4 sm:p-6 border border-gray-200">
          <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">Топ категории</h2>
          <div className="space-y-3 sm:space-y-4">
            {['Электроника', 'Одежда', 'Дом и сад', 'Спорт'].map((category, index) => (
              <div key={category} className="flex items-center justify-between">
                <span className="text-sm sm:text-base text-gray-700 truncate pr-2">{category}</span>
                <div className="flex items-center space-x-2 flex-shrink-0">
                  <div className="w-16 sm:w-24 h-2 bg-gray-200 overflow-hidden">
                    <div 
                      className="h-full bg-gray-800" 
                      style={{ width: `${(4 - index) * 25}%` }}
                    ></div>
                  </div>
                  <span className="text-xs sm:text-sm text-gray-600 w-8 sm:w-12 text-right">
                    {((4 - index) * 25)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Последние заказы */}
      <div className="bg-white rounded border border-gray-200">
        <div className="p-4 sm:p-6 border-b border-gray-200">
          <h2 className="text-lg sm:text-xl font-bold text-gray-900">Последние заказы</h2>
        </div>
        {/* Мобильная версия - карточки */}
        <div className="block sm:hidden divide-y divide-gray-200">
          {recentOrders.map((order) => (
            <div key={order.id} className="p-4">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className="text-sm font-medium text-gray-900">{order.id}</p>
                  <p className="text-sm text-gray-700 mt-1">{order.customer}</p>
                </div>
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded ${
                  order.status === 'Доставлен' ? 'bg-gray-800 text-white' :
                  order.status === 'В пути' ? 'bg-gray-600 text-white' :
                  'bg-gray-300 text-gray-800'
                }`}>
                  {order.status}
                </span>
              </div>
              <p className="text-sm text-gray-700 mb-1">{order.product}</p>
              <p className="text-sm font-medium text-gray-900">{order.amount}</p>
            </div>
          ))}
        </div>
        {/* Десктопная версия - таблица */}
        <div className="hidden sm:block overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID заказа</th>
                <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Клиент</th>
                <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Товар</th>
                <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Сумма</th>
                <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Статус</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-4 lg:px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{order.id}</td>
                  <td className="px-4 lg:px-6 py-4 whitespace-nowrap text-sm text-gray-700">{order.customer}</td>
                  <td className="px-4 lg:px-6 py-4 whitespace-nowrap text-sm text-gray-700">{order.product}</td>
                  <td className="px-4 lg:px-6 py-4 whitespace-nowrap text-sm text-gray-700">{order.amount}</td>
                  <td className="px-4 lg:px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded ${
                      order.status === 'Доставлен' ? 'bg-gray-800 text-white' :
                      order.status === 'В пути' ? 'bg-gray-600 text-white' :
                      'bg-gray-300 text-gray-800'
                    }`}>
                      {order.status}
                    </span>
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

export default Dashboard
