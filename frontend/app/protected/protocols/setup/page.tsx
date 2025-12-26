"use client";
import React, { useState } from 'react';
import { Check, FileText } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import axiosInstance from "@/lib/axiosInstance"
const NodeSetupPage = () => {
  const searchParams = useSearchParams();
  const [selectedProtocol] = useState(searchParams.get('protocol') || 'Ethereum');
  const planType = searchParams.get('plan') || 'BASIC';
  
  // Define all plan configurations
  const planConfigurations = {
    BASIC: {
      type: 'BASIC',
      price: 149,
      sla: '99.9%',
      locations: ['EU'],
      bandwidth: '100 Mbps',
      support: 'Premium',
      monthlyLimit: '250M Requests',
      ipWhitelist: false,
      domainCustomization: false
    },
    ADVANCE: {
      type: 'ADVANCE',
      price: 299,
      sla: '99.9%',
      locations: ['EU', 'US', 'APAC'],
      bandwidth: '1 Gbps',
      support: 'Priority',
      monthlyLimit: '2B Requests',
      ipWhitelist: true,
      domainCustomization: true
    },
    ENTERPRISE: {
      type: 'ENTERPRISE',
      price: 599,
      sla: '99.99%',
      locations: ['EU', 'US', 'APAC'],
      bandwidth: '3 Gbps',
      support: 'Enterprise',
      monthlyLimit: 'Unmetered',
      ipWhitelist: true,
      domainCustomization: true
    }
  };

  const [selectedPlan] = useState(planConfigurations[planType] || planConfigurations.BASIC);
  const [network, setNetwork] = useState('Mainnet');
  const [serverLocation, setServerLocation] = useState(selectedPlan.locations[0]);
  const [updateRule, setUpdateRule] = useState('Automatically');
  const [billingCycle, setBillingCycle] = useState('Monthly');

  const billingOptions = [
    { 
      label: 'Monthly Billing', 
      price: selectedPlan.price, 
      period: 'Month', 
      save: null 
    },
    { 
      label: 'Quarterly Billing', 
      price: selectedPlan.price * 0.95, 
      period: 'Month', 
      total: selectedPlan.price * 0.95 * 3, 
      quarterly: 'quarter', 
      save: '5.02%' 
    },
    { 
      label: 'Yearly Billing', 
      price: selectedPlan.price * 0.75, 
      period: 'Month', 
      total: selectedPlan.price * 0.75 * 12, 
      yearly: 'year', 
      save: '25.08%' 
    }
  ];

  const getCurrentPrice = () => {
    const selected = billingOptions.find(opt => opt.label.split(' ')[0] === billingCycle);
    return selected || billingOptions[0];
  };

  const currentPrice = getCurrentPrice();

  const handleCreateNode = async () => {
      const payload = {
      plan_type: planType,
      node_name: selectedProtocol,
      server_location: serverLocation,
      sw_update: updateRule,
      network_type: network,
    };
    try{
        const res = await axiosInstance.post('/options',payload);
        console.log("Node created successfully:", res.data);
    }catch(error){
      console.error("Error creating node:", error);
    }
  }

  return (
    <div className="min-h-screen  p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <h1 className="text-xl font-bold text-gray-900">RPC Nodes -</h1>
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 bg-gray-900 rounded-full flex items-center justify-center text-white text-xs font-bold">
                    {selectedProtocol[0]}
                  </div>
                  <span className="text-xl font-bold text-gray-900">{selectedProtocol}</span>
                </div>
              </div>
              <p className="text-xs text-gray-500">
                Dashboard / Manage RPC Nodes / Select Plan / Plan Details
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 font-medium text-sm">
                Select Other Protocol
              </button>
              <button className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 font-medium text-sm">
                Docs
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex gap-6">
          {/* Left Column - Setup Form */}
          <div className="flex-1 space-y-6">
            <h2 className="text-lg font-bold text-gray-900">Setup Your Node</h2>

            {/* Network Selection */}
            <div className='shadow-xl p-4 rounded-lg'>
              <label className="block text-sm font-bold text-gray-900 mb-3">
                Network Selection
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setNetwork('Mainnet')}
                  className={`p-4 rounded-md border text-left font-medium transition-all ${
                    network === 'Mainnet'
                      ? 'border-green-500 bg-green-50 text-gray-900'
                      : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                  } relative`}
                >
                  Mainnet
                  {network === 'Mainnet' && (
                    <Check className="absolute top-4 right-4 text-green-500 w-5 h-5" />
                  )}
                </button>
                <button
                  onClick={() => setNetwork('Testnet')}
                  className={`p-4 rounded-md border text-left font-medium transition-all ${
                    network === 'Testnet'
                      ? 'border-green-500 bg-green-50 text-gray-900'
                      : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                  } relative`}
                >
                  Testnet
                  {network === 'Testnet' && (
                    <Check className="absolute top-4 right-4 text-green-500 w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Server Location */}
            <div className='shadow-xl p-4 rounded-lg'>
              <label className="block text-sm font-bold text-gray-900 mb-3">
                Select Server Location
              </label>
              {selectedPlan.locations.length === 1 ? (
                <div className="relative">
                  <button className="w-full p-4 rounded-md border border-green-500 bg-green-50 text-left font-medium text-gray-900">
                    {serverLocation}
                    <Check className="absolute top-4 right-4 text-green-500 w-5 h-5" />
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-3 gap-4">
                  {selectedPlan.locations.map((location: string) => (
                    <button
                      key={location}
                      onClick={() => setServerLocation(location)}
                      className={`p-4 rounded-md border text-left font-medium transition-all ${
                        serverLocation === location
                          ? 'border-green-500 bg-green-50 text-gray-900'
                          : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                      } relative`}
                    >
                      {location}
                      {serverLocation === location && (
                        <Check className="absolute top-4 right-4 text-green-500 w-5 h-5" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Node Software Update Rules */}
            <div className='shadow-xl p-4 rounded-lg'>
              <label className="block text-sm font-bold text-gray-900 mb-3">
                Node Software Update Rules
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setUpdateRule('Automatically')}
                  className={`p-4 rounded-md border text-left font-medium transition-all ${
                    updateRule === 'Automatically'
                      ? 'border-green-500 bg-green-50 text-gray-900'
                      : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                  } relative`}
                >
                  Automatically
                  {updateRule === 'Automatically' && (
                    <Check className="absolute top-4 right-4 text-green-500 w-5 h-5" />
                  )}
                </button>
                <button
                  onClick={() => setUpdateRule('Manually')}
                  className={`p-4 rounded-md border text-left font-medium transition-all ${
                    updateRule === 'Manually'
                      ? 'border-green-500 bg-green-50 text-gray-900'
                      : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                  } relative`}
                >
                  Manually
                  {updateRule === 'Manually' && (
                    <Check className="absolute top-4 right-4 text-green-500 w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Price */}
            <div className='shadow-xl p-4 rounded-lg'>
              <label className="block text-sm font-bold text-gray-900 mb-3">
                Price
              </label>
              <div className="grid grid-cols-3 gap-4">
                {billingOptions.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => setBillingCycle(option.label.split(' ')[0])}
                    className={`p-4 rounded-md border text-left transition-all relative ${
                      billingCycle === option.label.split(' ')[0]
                        ? 'border-indigo-500 bg-indigo-50'
                        : 'border-gray-300 bg-white hover:border-gray-400'
                    }`}
                  >
                    {option.save && (
                      <span className="absolute -top-2 right-2 bg-indigo-600 text-white text-xs px-2 py-0.5 rounded">
                        Save {option.save}
                      </span>
                    )}
                    <div className="text-xs text-gray-600 mb-1 font-medium">{option.label}</div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-bold text-gray-900">${option.price.toFixed(2)}</span>
                      <span className="text-sm text-gray-600">/ {option.period}</span>
                    </div>
                    {option.total && (
                      <div className="text-xs text-gray-500 mt-1">
                        ${option.total.toFixed(2)} / {option.quarterly || option.yearly}
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Configuration Summary */}
          <div className="w-96">
            <div className="bg-gradient-to-b from-blue-400 to-white rounded-lg p-6 border border-blue-500">
              <div className="text-xs text-indigo-600 font-semibold mb-3 uppercase">YOUR NODE CONFIGURATION</div>
              
              <h3 className="text-base font-bold text-gray-900 mb-4">Configuration</h3>

              <div className="space-y-2.5 mb-6">
                <div className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <span className="text-sm text-gray-700">Plan</span>
                      <div className="text-right">
                        <div className="text-sm font-semibold text-gray-900">{selectedPlan.type}</div>
                        <button className="text-xs text-indigo-600 hover:text-indigo-700 font-medium">Change</button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 flex justify-between">
                    <span className="text-sm text-gray-700">Network</span>
                    <span className="text-sm font-semibold text-gray-900">{network}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 flex justify-between">
                    <span className="text-sm text-gray-700">Uptime SLA</span>
                    <span className="text-sm font-semibold text-gray-900">{selectedPlan.sla}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 flex justify-between">
                    <span className="text-sm text-gray-700">Location</span>
                    <span className="text-sm font-semibold text-gray-900">{serverLocation}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 flex justify-between">
                    <span className="text-sm text-gray-700">Bandwidth</span>
                    <span className="text-sm font-semibold text-gray-900">{selectedPlan.bandwidth}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 flex justify-between">
                    <span className="text-sm text-gray-700">Support</span>
                    <span className="text-sm font-semibold text-gray-900">{selectedPlan.support}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 flex justify-between">
                    <span className="text-sm text-gray-700">Monthly Limit</span>
                    <span className="text-sm font-semibold text-gray-900">{selectedPlan.monthlyLimit}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 flex justify-between">
                    <span className="text-sm text-gray-700">IP Whitelist</span>
                    <span className="text-sm font-semibold text-gray-900">
                      {selectedPlan.ipWhitelist ? 'Available' : 'Not Available'}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 flex justify-between">
                    <span className="text-sm text-gray-700">Domain Customization</span>
                    <span className="text-sm font-semibold text-gray-900">
                      {selectedPlan.domainCustomization ? 'Available' : 'Not Available'}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 flex justify-between">
                    <span className="text-sm text-gray-700">Software Upgrades</span>
                    <span className="text-sm font-semibold text-gray-900">False</span>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 flex justify-between">
                    <span className="text-sm text-gray-700">Software Update Rule</span>
                    <span className="text-sm font-semibold text-gray-900">{updateRule}</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-indigo-200 pt-4 mb-6">
                <h4 className="text-sm font-bold text-gray-900 mb-3">Monitoring & SLA</h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <FileText className="w-4 h-4 text-indigo-600" />
                    Monitoring Dashboard
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <FileText className="w-4 h-4 text-indigo-600" />
                    Alerts and Notification
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <FileText className="w-4 h-4 text-indigo-600" />
                    Enterprise SLA {selectedPlan.sla}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <FileText className="w-4 h-4 text-indigo-600" />
                    Uptime Guarantee
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <FileText className="w-4 h-4 text-indigo-600" />
                    24/7 Tech Support
                  </div>
                </div>
              </div>

              <div className="bg-indigo-100 rounded-lg p-4 mb-4">
                <div className="text-xs text-indigo-600 font-semibold mb-2 uppercase">PRICING</div>
                <div className="flex justify-between items-start">
                  <span className="text-sm text-gray-700 font-medium">Monthly Recurring Cost</span>
                  <div className="text-right">
                    <div className="text-lg font-bold text-gray-900">${currentPrice.price.toFixed(2)} / Month</div>
                    {currentPrice.total && (
                      <div className="text-xs text-gray-600">${currentPrice.price.toFixed(2)} / Month</div>
                    )}
                  </div>
                </div>
              </div>

              <button onClick={handleCreateNode} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition-colors">
                Create Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NodeSetupPage;