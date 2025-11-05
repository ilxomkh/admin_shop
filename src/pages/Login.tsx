import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { LogIn, ShoppingBag } from 'lucide-react'

const Login = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    // Если пользователь уже авторизован, перенаправить на главную
    if (localStorage.getItem('isAuthenticated') === 'true') {
      navigate('/')
    }
  }, [navigate])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (username === 'admin' && password === 'test123') {
      localStorage.setItem('isAuthenticated', 'true')
      localStorage.setItem('username', username)
      navigate('/')
    } else {
      setError('Неверный логин или пароль')
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded border border-gray-200 w-full max-w-md p-6 sm:p-8">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-gray-900 p-3 rounded">
              <ShoppingBag className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Админ панель</h1>
          <p className="text-sm sm:text-base text-gray-600">Войдите в систему для продолжения</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-gray-200 border border-gray-300 text-gray-800 px-4 py-3 rounded text-sm">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Логин
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-gray-400 text-sm sm:text-base"
              placeholder="Введите логин"
              autoComplete="username"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Пароль
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-gray-400 text-sm sm:text-base"
              placeholder="Введите пароль"
              autoComplete="current-password"
            />
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center space-x-2 bg-gray-900 text-white px-4 py-2 rounded hover:bg-gray-800 transition-colors text-sm sm:text-base"
          >
            <LogIn className="h-5 w-5" />
            <span>Войти</span>
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-xs sm:text-sm text-gray-500">
            Логин: <span className="font-medium text-gray-700">admin</span>
          </p>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Пароль: <span className="font-medium text-gray-700">test123</span>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login

