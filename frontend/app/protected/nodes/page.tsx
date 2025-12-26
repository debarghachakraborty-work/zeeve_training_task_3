import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { AlertCircle, CreditCard } from 'lucide-react';
import Link from 'next/link';

// Mock function - replace with your actual API call
// async function getUserNodes(userId: string) {
//   const res = await fetch(`${process.env.API_URL}/nodes/${userId}`, {
//     cache: 'no-store'
//   });
  
//   if (!res.ok) {
//     return [];
//   }
  
//   return res.json();
// }

export default async function RPCNodesPage() {
  
  const nodes = [];
  
  return (
    <div className="min-h-screen  p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">RPC Nodes</h1>
            <p className="text-gray-500 mt-1">Dashboard / Manage RPC Nodes</p>
          </div>
          <Link href="/protected/protocols" className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-lg font-medium flex items-center gap-2 shadow-md transition-colors">
            <CreditCard size={20} />
            Buy Subscription
          </Link>
        </div>

        {/* Table Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          {/* Alert Banner */}
          {nodes.length === 0 && (
            <div className="m-6 bg-yellow-50 border-2 border-yellow-400 rounded-xl p-6 flex items-start gap-3">
              <div className="bg-yellow-400 rounded-full p-1 flex-shrink-0 mt-0.5">
                <AlertCircle className="text-white" size={20} />
              </div>
              <p className="text-gray-900">
                Hey! You don't have any active node right now, please{' '}
                <Link href="/protocols" className="text-cyan-500 hover:text-cyan-600 font-medium">
                  purchase subscription
                </Link>{' '}
                and deploy it.
              </p>
            </div>
          )}

          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">
              RPC Nodes ({nodes.length})
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr >
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Protocol
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Node Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Node Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Plan
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Next Billing Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Created On
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {nodes.length > 0 ? (
                  nodes.map((node: any) => (
                    <tr key={node.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm text-gray-900">{node.protocol}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">{node.name}</td>
                      <td className="px-6 py-4 text-sm">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          node.status === 'active' 
                            ? 'bg-green-100 text-green-700' 
                            : 'bg-red-100 text-red-700'
                        }`}>
                          {node.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">{node.plan}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">{node.nextBillingDate}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">{node.createdOn}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        <button className="text-indigo-600 hover:text-indigo-800 font-medium">
                          Manage
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="px-6 py-16 text-center">
                      <p className="text-gray-400 text-sm">No data available.</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}