import { createClient } from '@/utils/supabase/server'
import { updateStatus, createAnnouncement } from './actions'
import { redirect } from 'next/navigation'
import { formatDistanceToNow } from 'date-fns'

export default async function AdminDashboard() {
  const supabase = await createClient()

  // 1. Security & Role Check
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single()

  if (profile?.role !== 'admin' && profile?.role !== 'warden') {
    return <div className="p-10 text-center text-red-500">Access Denied. Admins Only.</div>
  }

  // 2. Fetch ALL Data
  const { data: issues } = await supabase
    .from('issues')
    .select('*, profiles(email, room_number)')
    .order('created_at', { ascending: false })

  // 3. Calculate Analytics
  const totalIssues = issues?.length || 0;
  const resolvedIssues = issues?.filter(i => i.status === 'resolved').length || 0;
  const pendingIssues = totalIssues - resolvedIssues;
  const highPriority = issues?.filter(i => i.priority === 'high' && i.status !== 'resolved').length || 0;

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">🛡️ Management Console</h1>
        <p className="text-gray-500">Overview & Controls</p>
      </header>

      {/* --- SECTION 1: Analytics Cards --- */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <p className="text-sm font-medium text-gray-500">Total Reports</p>
          <p className="text-2xl font-bold text-gray-900">{totalIssues}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <p className="text-sm font-medium text-gray-500">Pending</p>
          <p className="text-2xl font-bold text-orange-600">{pendingIssues}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <p className="text-sm font-medium text-gray-500">Resolved</p>
          <p className="text-2xl font-bold text-green-600">{resolvedIssues}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-red-200">
          <p className="text-sm font-medium text-red-500">Urgent Issues</p>
          <p className="text-2xl font-bold text-red-600">{highPriority}</p>
        </div>
      </div>

      {/* --- SECTION 2: Post Announcement Form --- */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
        <h2 className="text-lg font-bold text-gray-800 mb-4">📢 Post New Announcement</h2>
        <form action={createAnnouncement} className="flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-1 w-full">
            <label className="block text-xs font-medium text-gray-500 mb-1">Title</label>
            <input name="title" required placeholder="e.g. Water Cut" className="w-full border rounded p-2 text-sm" />
          </div>
          <div className="flex-[2] w-full">
            <label className="block text-xs font-medium text-gray-500 mb-1">Message</label>
            <input name="content" required placeholder="Details..." className="w-full border rounded p-2 text-sm" />
          </div>
          <div className="flex items-center gap-2 mb-2">
            <input type="checkbox" name="is_urgent" id="urgent" className="w-4 h-4" />
            <label htmlFor="urgent" className="text-sm font-medium text-red-600">Urgent</label>
          </div>
          <button className="bg-black text-white px-6 py-2 rounded text-sm hover:bg-gray-800 w-full md:w-auto">Post</button>
        </form>
      </div>

      {/* --- SECTION 3: Issues Table --- */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Issue</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Location</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {issues?.map((issue) => (
              <tr key={issue.id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4">
                  <div className="text-sm font-bold text-gray-900">{issue.title}</div>
                  <div className="text-xs text-gray-500">{formatDistanceToNow(new Date(issue.created_at))} ago</div>
                </td>
                <td className="px-6 py-4">
                   <div className="text-sm text-gray-900">Room {issue.profiles?.room_number || 'N/A'}</div>
                   <div className="text-xs text-gray-500">{issue.profiles?.email}</div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">{issue.category}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 text-xs rounded-full font-semibold
                    ${issue.status === 'resolved' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                    {issue.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm font-medium">
                  {issue.status !== 'resolved' && (
                    <form action={updateStatus.bind(null, issue.id, 'resolved')}>
                      <button className="text-green-600 hover:text-green-900 bg-green-50 px-3 py-1 rounded border border-green-200">
                        Mark Resolved
                      </button>
                    </form>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}