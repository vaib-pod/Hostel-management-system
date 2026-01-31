import { createClient } from '@/utils/supabase/server'
import Link from 'next/link'
import { formatDistanceToNow } from 'date-fns'
import { signout } from '../auth/actions' // <--- Import the action

export default async function Dashboard() {
  const supabase = await createClient()

  const { data: issues } = await supabase
    .from('issues')
    .select('*')
    .order('created_at', { ascending: false })

  const { data: announcements } = await supabase
    .from('announcements')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(5)

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        
        {/* --- HEADER --- */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <h1 className="text-3xl font-bold text-gray-800">Hostel Dashboard</h1>
          
          <div className="flex gap-3 items-center">
            {/* Lost & Found */}
            <Link 
              href="/dashboard/lost-found" 
              className="bg-white text-gray-700 border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50 transition font-medium text-sm flex items-center gap-2"
            >
              🔍 Lost & Found
            </Link>

            {/* Report Button */}
            <Link 
              href="/dashboard/report" 
              className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition font-medium text-sm"
            >
              + Report Issue
            </Link>

            {/* NEW: Logout Button */}
            <form action={signout}>
              <button className="text-red-600 hover:text-red-800 text-sm font-bold px-3 py-2 border border-transparent hover:border-red-100 rounded-lg transition">
                Log Out
              </button>
            </form>
          </div>
        </div>

        {/* ... (The rest of your dashboard code remains exactly the same) ... */}
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* --- LEFT COLUMN: Issues List --- */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xl font-semibold text-gray-700 mb-4">My Reported Issues</h2>
            
            {issues?.length === 0 ? (
              <div className="bg-white p-10 rounded-xl shadow-sm text-center border border-dashed border-gray-300">
                <p className="text-gray-500">No issues reported yet.</p>
              </div>
            ) : (
              issues?.map((issue) => (
                <div key={issue.id} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide border
                          ${issue.priority === 'high' ? 'bg-red-50 text-red-700 border-red-200' : 
                            issue.priority === 'medium' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' : 
                            'bg-green-50 text-green-700 border-green-200'}`}
                        >
                          {issue.priority}
                        </span>
                        <span className="text-gray-400 text-xs">
                          {formatDistanceToNow(new Date(issue.created_at))} ago
                        </span>
                      </div>
                      <h3 className="font-bold text-gray-900">{issue.title}</h3>
                    </div>
                    
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold
                      ${issue.status === 'resolved' ? 'bg-green-100 text-green-800' : 'bg-blue-50 text-blue-700'}`}
                    >
                      {issue.status}
                    </span>
                  </div>

                  <p className="text-gray-600 text-sm mb-4">{issue.description}</p>

                  {/* IMAGE DISPLAY */}
                  {issue.image_url && (
                    <div className="relative h-48 w-full rounded-lg overflow-hidden border border-gray-100 mb-2 bg-gray-100">
                      <img 
                        src={issue.image_url} 
                        alt="Issue Evidence" 
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <div className="text-xs text-gray-400 mt-2">
                    Category: <span className="font-medium text-gray-600">{issue.category}</span>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* --- RIGHT COLUMN: Notice Board --- */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-6">
              <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                📢 Notice Board
              </h2>
              
              <div className="space-y-4">
                {announcements?.length === 0 ? (
                  <p className="text-gray-400 text-sm italic">No updates available.</p>
                ) : (
                  announcements?.map((notice) => (
                    <div key={notice.id} className={`p-4 rounded-lg border relative
                      ${notice.is_urgent ? 'bg-red-50 border-red-100' : 'bg-gray-50 border-gray-100'}`}
                    >
                      {notice.is_urgent && (
                        <span className="absolute top-2 right-2 text-[10px] font-bold bg-red-200 text-red-800 px-1.5 py-0.5 rounded">
                          URGENT
                        </span>
                      )}
                      <h3 className={`font-semibold text-sm pr-12 ${notice.is_urgent ? 'text-red-800' : 'text-gray-900'}`}>
                        {notice.title}
                      </h3>
                      <p className="text-gray-600 text-xs mt-1 leading-relaxed">{notice.content}</p>
                      <p className="text-gray-400 text-[10px] mt-2 text-right">
                        {new Date(notice.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}