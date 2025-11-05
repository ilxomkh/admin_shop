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
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Дашборд</h1>
        <p className="text-gray-600 mt-1">Обзор статистики и активности магазина</p>
      </div>

      {/* Статистика */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.title} className="bg-white rounded p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <div className="flex items-center mt-2">
                    {stat.trend === 'up' ? (
                      <ArrowUpRight className="h-4 w-4 text-gray-700 mr-1" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4 text-gray-700 mr-1" />
                    )}
                    <span className="text-sm text-gray-700">
                      {stat.change}
                    </span>
                    <span className="text-sm text-gray-500 ml-1">за месяц</span>
                  </div>
                </div>
                <div className={`${stat.color} p-3 rounded`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* График и таблица */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded p-6 border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Продажи за последние 7 дней</h2>
          <ResponsiveContainer width="100%" height={256}>
            <LineChart data={salesData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey="date" 
                stroke="#6b7280"
                style={{ fontSize: '12px' }}
                tick={{ fill: '#6b7280' }}
              />
              <YAxis 
                stroke="#6b7280"
                style={{ fontSize: '12px' }}
                tick={{ fill: '#6b7280' }}
                tickFormatter={(value) => `${(value / 1000000).toFixed(0)}M`}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '4px',
                  padding: '8px'
                }}
                labelStyle={{ color: '#374151', fontWeight: '600', marginBottom: '4px' }}
                formatter={(value: number) => formatCurrency(value)}
              />
              <Line 
                type="monotone" 
                dataKey="sales" 
                stroke="#111827" 
                strokeWidth={2}
                dot={{ fill: '#111827', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded p-6 border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Топ категории</h2>
          <div className="space-y-4">
            {['Электроника', 'Одежда', 'Дом и сад', 'Спорт'].map((category, index) => (
              <div key={category} className="flex items-center justify-between">
                <span className="text-gray-700">{category}</span>
                <div className="flex items-center space-x-2">
                  <div className="w-24 h-2 bg-gray-200 overflow-hidden">
                    <div 
                      className="h-full bg-gray-800" 
                      style={{ width: `${(4 - index) * 25}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600 w-12 text-right">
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
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Последние заказы</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID заказа</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Клиент</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Товар</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Сумма</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Статус</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{order.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{order.customer}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{order.product}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{order.amount}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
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
