import { useState } from 'react'
import { createPortal } from 'react-dom'
import { Plus, Search, Edit, Trash2, FolderTree, X } from 'lucide-react'

interface Category {
  id: string
  name: string
  description: string
  productsCount: number
  parentCategory: string | null
}

const Categories = () => {
  const [categories, setCategories] = useState<Category[]>([
    { id: '1', name: 'Электроника', description: 'Ноутбуки, телефоны, планшеты', productsCount: 124, parentCategory: null },
    { id: '2', name: 'Одежда', description: 'Мужская и женская одежда', productsCount: 89, parentCategory: null },
    { id: '3', name: 'Дом и сад', description: 'Мебель, декор, садовые товары', productsCount: 67, parentCategory: null },
    { id: '4', name: 'Спорт', description: 'Спортивные товары и инвентарь', productsCount: 45, parentCategory: null },
    { id: '5', name: 'Ноутбуки', description: 'Портативные компьютеры', productsCount: 23, parentCategory: '1' },
    { id: '6', name: 'Смартфоны', description: 'Мобильные телефоны', productsCount: 48, parentCategory: '1' },
  ])

  const [searchTerm, setSearchTerm] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState<Category | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    parentCategory: ''
  })

  const filteredCategories = categories.filter(category =>
    category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    category.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const parentCategories = categories.filter(c => !c.parentCategory && (!editingCategory || c.id !== editingCategory.id))

  const getParentCategoryName = (parentId: string | null) => {
    if (!parentId) return null
    return categories.find(c => c.id === parentId)?.name || null
  }

  const handleOpenModal = (category?: Category) => {
    if (category) {
      setEditingCategory(category)
      setFormData({
        name: category.name,
        description: category.description,
        parentCategory: category.parentCategory || ''
      })
    } else {
      setEditingCategory(null)
      setFormData({
        name: '',
        description: '',
        parentCategory: ''
      })
    }
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingCategory(null)
    setFormData({
      name: '',
      description: '',
      parentCategory: ''
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingCategory) {
      // Редактирование категории
      setCategories(categories.map(c => 
        c.id === editingCategory.id 
          ? {
              ...c,
              name: formData.name,
              description: formData.description,
              parentCategory: formData.parentCategory || null
            }
          : c
      ))
    } else {
      // Добавление новой категории
      const newCategory: Category = {
        id: String(Date.now()),
        name: formData.name,
        description: formData.description,
        productsCount: 0,
        parentCategory: formData.parentCategory || null
      }
      setCategories([...categories, newCategory])
    }
    handleCloseModal()
  }

  const handleDelete = (id: string) => {
    const category = categories.find(c => c.id === id)
    if (category && category.productsCount > 0) {
      alert('Невозможно удалить категорию, в которой есть товары')
      return
    }
    if (window.confirm('Вы уверены, что хотите удалить эту категорию?')) {
      setCategories(categories.filter(c => c.id !== id))
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Категории</h1>
          <p className="text-gray-600 mt-1">Управление категориями товаров</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="flex items-center space-x-2 bg-gray-900 text-white px-4 py-2 rounded hover:bg-gray-800 transition-colors"
        >
          <Plus className="h-5 w-5" />
          <span>Добавить категорию</span>
        </button>
      </div>

      {/* Статистика */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Всего категорий</p>
              <p className="text-2xl font-bold text-gray-900">{categories.length}</p>
            </div>
            <div className="bg-gray-800 p-3 rounded">
              <FolderTree className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Родительские категории</p>
              <p className="text-2xl font-bold text-gray-900">{categories.filter(c => !c.parentCategory).length}</p>
            </div>
            <div className="bg-gray-700 p-3 rounded">
              <FolderTree className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Подкатегории</p>
              <p className="text-2xl font-bold text-gray-900">{categories.filter(c => c.parentCategory).length}</p>
            </div>
            <div className="bg-gray-600 p-3 rounded">
              <FolderTree className="h-6 w-6 text-white" />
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
            placeholder="Поиск категорий..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-gray-400"
          />
        </div>
      </div>

      {/* Таблица категорий */}
      <div className="bg-white rounded border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Категория</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Описание</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Родительская категория</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Товаров</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Действия</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredCategories.map((category) => (
                <tr key={category.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 bg-gray-200 rounded flex items-center justify-center mr-3">
                        <FolderTree className="h-5 w-5 text-gray-600" />
                      </div>
                      <div className="text-sm font-medium text-gray-900">{category.name}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">{category.description}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {category.parentCategory ? (
                      <span className="text-sm text-gray-700">{getParentCategoryName(category.parentCategory)}</span>
                    ) : (
                      <span className="text-sm text-gray-400">—</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-medium text-gray-900">{category.productsCount}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end space-x-2">
                      <button 
                        onClick={() => handleOpenModal(category)}
                        className="text-gray-700 hover:text-gray-900 p-2 hover:bg-gray-100 rounded transition-colors"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button 
                        onClick={() => handleDelete(category.id)}
                        className="text-gray-700 hover:text-gray-900 p-2 hover:bg-gray-100 rounded transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Модальное окно */}
      {isModalOpen && createPortal(
        <div 
          className="fixed top-0 left-0 right-0 bottom-0 w-full h-full bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-[9999]"
          style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0 }}
          onClick={handleCloseModal}
        >
          <div 
            className="bg-white rounded border border-gray-200 w-full max-w-md mx-4 z-[10000]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">
                {editingCategory ? 'Редактировать категорию' : 'Добавить категорию'}
              </h2>
              <button
                onClick={handleCloseModal}
                className="text-gray-500 hover:text-gray-900 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Название категории
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-gray-400"
                  placeholder="Введите название категории"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Описание
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-gray-400 resize-none"
                  placeholder="Введите описание категории"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Родительская категория (необязательно)
                </label>
                <select
                  name="parentCategory"
                  value={formData.parentCategory}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-gray-400"
                >
                  <option value="">Нет (основная категория)</option>
                  {parentCategories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-200">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded hover:bg-gray-50 transition-colors"
                >
                  Отмена
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-gray-900 text-white rounded hover:bg-gray-800 transition-colors"
                >
                  {editingCategory ? 'Сохранить' : 'Добавить'}
                </button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}
    </div>
  )
}

export default Categories
