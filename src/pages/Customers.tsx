import { useState } from 'react'
import { Search, Mail, Phone, Calendar, ShoppingBag } from 'lucide-react'

interface Customer {
  id: string
  name: string
  email: string
  phone: string
  orders: number
  totalSpent: number
  registeredDate: string
}

const Customers = () => {
  const [customers] = useState<Customer[]>([
    { id: '1', name: 'Иван Иванов', email: 'ivan@example.com', phone: '+7 (999) 123-45-67', orders: 5, totalSpent: 124995000, registeredDate: '2023-06-15' },
    { id: '2', name: 'Мария Петрова', email: 'maria@example.com', phone: '+7 (999) 234-56-78', orders: 3, totalSpent: 62997000, registeredDate: '2023-08-20' },
    { id: '3', name: 'Алексей Сидоров', email: 'alex@example.com', phone: '+7 (999) 345-67-89', orders: 8, totalSpent: 199992000, registeredDate: '2023-05-10' },
    { id: '4', name: 'Елена Козлова', email: 'elena@example.com', phone: '+7 (999) 456-78-90', orders: 2, totalSpent: 25998000, registeredDate: '2023-09-05' },
    { id: '5', name: 'Дмитрий Смирнов', email: 'dmitry@example.com', phone: '+7 (999) 567-89-01', orders: 12, totalSpent: 299988000, registeredDate: '2023-03-22' },
  ])

  const [searchTerm, setSearchTerm] = useState('')

  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.phone.includes(searchTerm)
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Клиенты</h1>
          <p className="text-gray-600 mt-1">Управление клиентской базой</p>
        </div>
      </div>

      {/* Статистика */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Всего клиентов</p>
              <p className="text-2xl font-bold text-gray-900">{customers.length}</p>
            </div>
            <div className="bg-gray-800 p-3 rounded">
              <ShoppingBag className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Активных клиентов</p>
              <p className="text-2xl font-bold text-gray-900">{customers.filter(c => c.orders > 0).length}</p>
            </div>
            <div className="bg-gray-700 p-3 rounded">
              <ShoppingBag className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Средний чек</p>
              <p className="text-2xl font-bold text-gray-900">
                UZS {Math.round(customers.reduce((sum, c) => sum + c.totalSpent, 0) / customers.length).toLocaleString()}
              </p>
            </div>
            <div className="bg-gray-600 p-3 rounded">
              <ShoppingBag className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Поиск */}
      <div className="bg-white rounded p-4 border border-gray-200">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Поиск по имени, email или телефону..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-gray-400"
          />
        </div>
      </div>

      {/* Таблица клиентов */}
      <div className="bg-white rounded border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Клиент</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Контакты</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Заказов</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Потрачено</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Регистрация</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredCustomers.map((customer) => (
                <tr key={customer.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 bg-gray-900 rounded flex items-center justify-center text-white font-semibold mr-3">
                        {customer.name.charAt(0)}
                      </div>
                      <div className="text-sm font-medium text-gray-900">{customer.name}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-700 flex items-center space-x-1 mb-1">
                      <Mail className="h-4 w-4 text-gray-400" />
                      <span>{customer.email}</span>
                    </div>
                    <div className="text-sm text-gray-700 flex items-center space-x-1">
                      <Phone className="h-4 w-4 text-gray-400" />
                      <span>{customer.phone}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-medium text-gray-900">{customer.orders}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-medium text-gray-900">UZS {customer.totalSpent.toLocaleString()}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-700 flex items-center space-x-1">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      <span>{customer.registeredDate}</span>
                    </div>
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

export default Customers
