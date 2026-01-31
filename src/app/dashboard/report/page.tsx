import { createIssue } from '../actions'
import Link from 'next/link'

export default function ReportPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-6 flex items-center justify-center">
      <div className="w-full max-w-lg bg-white rounded-xl shadow-sm p-8 border border-gray-200">
        <div className="mb-6">
          <Link href="/dashboard" className="text-sm text-gray-600 hover:text-black font-medium">
            ← Back to Dashboard
          </Link>
          <h1 className="text-2xl font-bold mt-2 text-gray-900">Report an Issue</h1>
          <p className="text-gray-600 text-sm">Describe the problem clearly for quick resolution.</p>
        </div>

        <form action={createIssue} className="space-y-4">
          {/* Title */}
          <div>
            <label className="block text-sm font-bold text-gray-800 mb-1">Title</label>
            <input 
              name="title" 
              type="text" 
              required
              placeholder="e.g. Fan not working in Room 302"
              className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-black focus:border-black outline-none bg-white text-black placeholder:text-gray-400" 
            />
          </div>

          {/* Category & Priority Row */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-gray-800 mb-1">Category</label>
              <select name="category" className="w-full border border-gray-300 rounded-lg p-2.5 bg-white text-black focus:ring-2 focus:ring-black outline-none">
                <option value="Electrical">Electrical</option>
                <option value="Plumbing">Plumbing</option>
                <option value="Furniture">Furniture</option>
                <option value="Internet">Internet</option>
                <option value="Cleanliness">Cleanliness</option>
                <option value="Mess">Mess (Food)</option>
                <option value="Others">Others</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-800 mb-1">Priority</label>
              <select name="priority" className="w-full border border-gray-300 rounded-lg p-2.5 bg-white text-black focus:ring-2 focus:ring-black outline-none">
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-bold text-gray-800 mb-1">Description</label>
            <textarea 
              name="description" 
              required
              rows={4}
              className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-black outline-none bg-white text-black placeholder:text-gray-400"
              placeholder="Provide details..."
            ></textarea>
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-sm font-bold text-gray-800 mb-1">Upload Photo (Optional)</label>
            <input 
              type="file" 
              name="image" 
              accept="image/*" 
              className="w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-bold file:bg-gray-100 file:text-gray-800 hover:file:bg-gray-200 cursor-pointer"
            />
          </div>

          {/* Private Checkbox */}
          <div className="flex items-center gap-2">
            <input type="checkbox" name="is_private" id="is_private" className="w-4 h-4 text-black focus:ring-black" />
            <label htmlFor="is_private" className="text-sm font-medium text-gray-700">
              Mark as Private (Visible only to you and Warden)
            </label>
          </div>

          <button 
            type="submit" 
            className="w-full bg-black text-white font-bold py-3 rounded-lg hover:bg-gray-800 transition shadow-sm"
          >
            Submit Complaint
          </button>
        </form>
      </div>
    </div>
  )
}