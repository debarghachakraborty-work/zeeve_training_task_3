"use client";
import React, { useState } from 'react';
import { Search, Check, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { PlanCard } from '@/_components/PlanCard';
const ProtocolSelect = () => {
  const router = useRouter();
  const [selectedTab, setSelectedTab] = useState('full');
  const [selectedProtocol, setSelectedProtocol] = useState('Ethereum');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPlan, setSelectedPlan] = useState('ADVANCE');

  const protocols = [
    { name: 'Avalanche', color: 'bg-red-500' },
    { name: 'Coreum', color: 'bg-emerald-500' },
    { name: 'Arbitrum', color: 'bg-blue-400' },
    { name: 'Binance', color: 'bg-yellow-500' },
    { name: 'Bitcoin', color: 'bg-orange-500' },
    { name: 'Celo', color: 'bg-yellow-400' },
    { name: 'Ethereum', color: 'bg-gray-800' },
    { name: 'Etherlink', color: 'bg-emerald-600' },
    { name: 'Fantom', color: 'bg-blue-500' },
    { name: 'Solana', color: 'bg-gray-900' },
    { name: 'Tron', color: 'bg-red-600' },
    { name: 'ZkEVM', color: 'bg-purple-600' }
  ];

  const plans = [
    {
      type: 'BASIC',
      price: 149,
      sla: '99.9%',
      location: 'EU',
      bandwidth: '100 Mbps',
      support: 'Premium',
      monthlyLimit: '250M Requests',
      ipWhitelist: false,
      domainCustomization: false,
      popular: false
    },
    {
      type: 'ADVANCE',
      price: 299,
      sla: '99.9%',
      location: 'EU, US, APAC',
      bandwidth: '1 Gbps',
      support: 'Priority',
      monthlyLimit: '2B Requests',
      ipWhitelist: true,
      domainCustomization: true,
      popular: true
    },
    {
      type: 'ENTERPRISE',
      price: 599,
      sla: '99.99%',
      location: 'EU, US, APAC',
      bandwidth: '3 Gbps',
      support: 'Enterprise',
      monthlyLimit: 'Unmetered',
      ipWhitelist: true,
      domainCustomization: true,
      popular: false
    }
  ];

  const handleContinue = () => {
    router.push(`protocols/setup?protocol=${selectedProtocol}&plan=${selectedPlan}`);
  };

  const filteredProtocols = protocols.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Select your Smart Node</h1>
          <p className="text-gray-600">Dashboard / Manage RPC Node / Select Plan</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setSelectedTab('full')}
            className={`flex-1 py-3 px-6 rounded-lg font-medium transition-all ${
              selectedTab === 'full'
                ? 'bg-purple-600 text-white shadow-lg'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            Full Nodes
          </button>
          <button
            onClick={() => setSelectedTab('validator')}
            className={`flex-1 py-3 px-6 rounded-lg font-medium transition-all ${
              selectedTab === 'validator'
                ? 'bg-purple-600 text-white shadow-lg'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            Validator Nodes
          </button>
          <button
            onClick={() => setSelectedTab('archive')}
            className={`flex-1 py-3 px-6 rounded-lg font-medium transition-all ${
              selectedTab === 'archive'
                ? 'bg-purple-600 text-white shadow-lg'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            Archive Nodes
          </button>
        </div>

        {/* Main Container - Sidebar and Content Together */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="flex">
            {/* Sidebar */}
            <div className="w-64 bg-gray-50 border-r border-gray-200 p-4">
              <div className="relative mb-4">
                <input
                  type="text"
                  placeholder="Search Protocol"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-4 pr-10 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 bg-white"
                />
                <Search className="absolute right-3 top-2.5 text-gray-400 w-5 h-5" />
              </div>

              <div className="space-y-1">
                {filteredProtocols.map((protocol) => (
                  <button
                    key={protocol.name}
                    onClick={() => setSelectedProtocol(protocol.name)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      selectedProtocol === protocol.name
                        ? 'bg-purple-50 text-purple-700'
                        : 'hover:bg-white text-gray-700'
                    }`}
                  >
                    <div className={`w-6 h-6 ${protocol.color} rounded-full flex items-center justify-center text-white text-xs font-bold`}>
                      {protocol.name[0]}
                    </div>
                    <span className="font-medium">{protocol.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 p-8">
              <div className="mb-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center text-white font-bold">
                  {selectedProtocol[0]}
                </div>
                <h2 className="text-2xl font-bold text-gray-900">{selectedProtocol}</h2>
              </div>

              {/* Pricing Cards */}
              <div className="grid grid-cols-3 gap-6">
                {plans.map((plan, index) => (
                   <PlanCard
                    key={index}
                    plan={plan}
                    isSelected={selectedPlan === plan.type}
                    onSelect={() => setSelectedPlan(plan.type)}
                    onContinue={handleContinue}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProtocolSelect;