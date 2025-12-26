
"use client";
import React from 'react';
import {  Check, X } from 'lucide-react';


export const PlanCard = ({ plan, isSelected, onSelect, onContinue }) => {
  const handleButtonClick = () => {
    if (isSelected) {
      onContinue();
    } else {
      onSelect();
    }
  };

  return (
    <div
      className={`bg-white rounded-2xl shadow-lg overflow-hidden border ${
        isSelected ? 'ring-2 ring-purple-500' : 'border-gray-200'
      }`}
    >
      {plan.popular ? (
        <div className="bg-orange-100 text-orange-600 text-xs font-semibold px-4 py-2 text-center border-b border-orange-200">
          MOST POPULAR
        </div>
      ) : (
        <div className="h-[34px]"></div>
      )}
      
      <div className="p-6">
        <div className="text-center mb-6">
          <p className="text-sm font-semibold text-purple-600 tracking-wider mb-2">
            {plan.type}
          </p>
          <div className="flex items-baseline justify-center">
            <span className="text-4xl font-bold text-gray-900">${plan.price}</span>
            <span className="text-gray-600 ml-2">/ Month</span>
          </div>
        </div>

        <div className="space-y-4 mb-6">
          <div className="flex justify-between py-2 border-b border-gray-100">
            <span className="text-sm text-gray-600">SLA</span>
            <span className="text-sm font-semibold text-gray-900">{plan.sla}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-100">
            <span className="text-sm text-gray-600">Location</span>
            <span className="text-sm font-semibold text-gray-900">{plan.location}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-100">
            <span className="text-sm text-gray-600">Bandwidth</span>
            <span className="text-sm font-semibold text-gray-900">{plan.bandwidth}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-100">
            <span className="text-sm text-gray-600">Support</span>
            <span className="text-sm font-semibold text-gray-900">{plan.support}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-100">
            <span className="text-sm text-gray-600">Monthly Limit</span>
            <span className="text-sm font-semibold text-gray-900">{plan.monthlyLimit}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-100">
            <span className="text-sm text-gray-600">IP Whitelist</span>
            {plan.ipWhitelist ? (
              <Check className="w-5 h-5 text-green-500" />
            ) : (
              <X className="w-5 h-5 text-red-500" />
            )}
          </div>
          <div className="flex justify-between py-2">
            <span className="text-sm text-gray-600">Domain Customization</span>
            {plan.domainCustomization ? (
              <Check className="w-5 h-5 text-green-500" />
            ) : (
              <X className="w-5 h-5 text-red-500" />
            )}
          </div>
        </div>

        <button 
          onClick={handleButtonClick}
          className={`w-full py-3 rounded-lg font-semibold transition-all ${
            isSelected
              ? 'bg-white border-2 border-purple-600 text-purple-600 hover:bg-purple-50'
              : 'bg-purple-600 text-white hover:bg-purple-700 shadow-md'
          }`}
        >
          {isSelected ? 'Continue' : 'Select Plan'}
        </button>
      </div>
    </div>
  );
};