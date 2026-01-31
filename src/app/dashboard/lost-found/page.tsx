import { createClient } from '@/utils/supabase/server'
import { createLostItem, markAsClaimed } from './actions'
import { formatDistanceToNow } from 'date-fns'
import Link from 'next/link'
import Image from 'next/image'

export default async function LostFoundPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: items } = await supabase
    .from('lost_found')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-6">
          <Link href="/dashboard" className="text-sm text-gray-600 hover:text-black flex items-center gap-1 transition-colors font-medium">
            ← Back to Dashboard
          </Link>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-2">Lost & Found 🔍</h1>
        <p className="text-gray-600 mb-8 font-medium">Report lost items or help others find theirs.</p>

        {/* --- REPORT FORM --- */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-10">
          <h2 className="text-xl font-bold mb-4 text-gray-900">Post an Item</h2>
          <form action={createLostItem} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            <div className="col-span-2 md:col-span-1">
              <label className="block text-sm font-bold text-gray-800 mb-1">Item Name</label>
              <input 
                name="title" 
                required 
                placeholder="e.g. Black Sony Headphones" 
                className="w-full border border-gray-300 rounded-lg p-2.5 bg-white text-black focus:ring-2 focus:ring-black outline-none placeholder:text-gray-400" 
              />
            </div>

            <div className="col-span-2 md:col-span-1">
              <label className="block text-sm font-bold text-gray-800 mb-1">Location</label>
              <input 
                name="location" 
                required 
                placeholder="e.g. Library" 
                className="w-full border border-gray-300 rounded-lg p-2.5 bg-white text-black focus:ring-2 focus:ring-black outline-none placeholder:text-gray-400" 
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-800 mb-1">Status</label>
              <select name="type" className="w-full border border-gray-300 rounded-lg p-2.5 bg-white text-black focus:ring-2 focus:ring-black outline-none">
                <option value="lost">I LOST this item</option>
                <option value="found">I FOUND this item</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-800 mb-1">Contact Info</label>
              <input 
                name="contact" 
                required 
                placeholder="Room/Phone" 
                className="w-full border border-gray-300 rounded-lg p-2.5 bg-white text-black focus:ring-2 focus:ring-black outline-none placeholder:text-gray-400" 
              />
            </div>

            {/* Image Input */}
            <div className="col-span-2">
              <label className="block text-sm font-bold text-gray-800 mb-1">Upload Photo</label>
               <input 
                 type="file" 
                 name="image" 
                 accept="image/*" 
                 className="w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-bold file:bg-gray-100 file:text-gray-800 hover:file:bg-gray-200 cursor-pointer"
                />
            </div>

            <button className="col-span-2 bg-black text-white py-3 rounded-lg font-bold hover:bg-gray-800 transition shadow-sm mt-2">
              Submit Post
            </button>
          </form>
        </div>

        {/* --- ITEMS GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items?.map((item) => (
            <div key={item.id} className={`relative p-5 rounded-xl border flex flex-col justify-between h-full hover:shadow-md transition duration-200
              ${item.status === 'claimed' ? 'bg-gray-50 border-gray-200 opacity-80' : 'bg-white border-gray-200 shadow-sm'}`}
            >
              <div>
                <div className="flex justify-between items-start mb-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide
                    ${item.type === 'lost' ? 'bg-red-100 text-red-800 border border-red-200' : 'bg-green-100 text-green-800 border border-green-200'}`}
                  >
                    {item.type}
                  </span>
                  <span className="text-xs text-gray-500 font-medium">
                    {formatDistanceToNow(new Date(item.created_at))} ago
                  </span>
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-1">{item.title}</h3>
                <p className="text-gray-700 text-sm mb-4 font-medium flex items-center gap-1">
                  📍 {item.location}
                </p>
                
                {/* Image Display */}
                {item.image_url && (
                   <div className="relative h-40 w-full rounded-lg overflow-hidden border border-gray-100 mb-4 bg-gray-100">
                     <img 
                       src={item.image_url} 
                       alt="Item" 
                       className="w-full h-full object-cover"
                     />
                   </div>
                )}
                
                <div className="bg-gray-50 p-3 rounded-lg text-sm text-gray-800 border border-gray-100 mb-4">
                  <span className="font-bold block mb-1 text-xs text-gray-500 uppercase">Contact</span>
                  {item.contact_info}
                </div>
              </div>

              {item.status === 'open' ? (
                (user?.id === item.user_id) && (
                  <form action={markAsClaimed.bind(null, item.id)}>
                    <button className="w-full py-2.5 rounded-lg border-2 border-green-600 text-green-700 font-bold text-sm hover:bg-green-50 transition">
                      ✓ Mark as Found/Claimed
                    </button>
                  </form>
                )
              ) : (
                <div className="text-center py-2 text-green-800 font-bold text-sm bg-green-100 rounded-lg border border-green-200">
                  Item Claimed! 🎉
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}