import { login, signup } from '../auth/actions'

export default function LoginPage({ searchParams }: { searchParams: { message: string, error: string } }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
      <div className="w-full max-w-md bg-white rounded-lg shadow-md p-8">
        <h1 className="text-2xl font-bold text-center mb-6">Smart Hostel Issue Tracker</h1>
        
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input 
              name="email" 
              type="email" 
              required 
              className="mt-1 block w-full border border-gray-300 rounded-md p-2" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input 
              name="password" 
              type="password" 
              required 
              className="mt-1 block w-full border border-gray-300 rounded-md p-2" 
            />
          </div>

          {searchParams.error && <p className="text-red-500 text-sm">{searchParams.error}</p>}
          {searchParams.message && <p className="text-green-500 text-sm">{searchParams.message}</p>}

          <button formAction={login} className="w-full bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 transition">
            Log In
          </button>
          <button formAction={signup} className="w-full border border-blue-600 text-blue-600 p-2 rounded-md hover:bg-blue-50 transition">
            Sign Up
          </button>
        </form>
      </div>
    </div>
  )
}