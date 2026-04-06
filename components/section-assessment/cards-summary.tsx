'use client';

import React from 'react';
import { 
  FireIcon, 
  BellIcon, 
  ShieldExclamationIcon 
} from '@heroicons/react/24/solid';

interface CardsSummaryProps {
  highRiskCount: number;
  feverCount: number;
  dataQualityCount: number;
}

export const CardsSummary = ({ highRiskCount, feverCount, dataQualityCount }: CardsSummaryProps) => (
  <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-6'>
    <div className='stat bg-red-50 rounded-xl p-4 relative overflow-hidden border border-red-100'>
      <ShieldExclamationIcon className='stat-bg-icon text-red-600' />
      <div className='stat-title text-sm flex items-center gap-2 text-red-700 font-bold uppercase tracking-tight'>
        <ShieldExclamationIcon className='w-4 h-4' /> High Risk
      </div>
      <div className='stat-value text-red-600'>{highRiskCount}</div>
    </div>
    <div className='stat bg-orange-50 rounded-xl p-4 relative overflow-hidden border border-orange-100'>
      <FireIcon className='stat-bg-icon text-orange-500' />
      <div className='stat-title text-sm flex items-center gap-2 text-orange-600 font-bold uppercase tracking-tight'>
        <FireIcon className='w-4 h-4' /> Fevers
      </div>
      <div className='stat-value text-orange-500'>{feverCount}</div>
    </div>
    <div className='stat bg-yellow-50 rounded-xl p-4 relative overflow-hidden border border-yellow-100'>
      <BellIcon className='stat-bg-icon text-yellow-500' />
      <div className='stat-title text-sm flex items-center gap-2 text-yellow-700 font-bold uppercase tracking-tight'>
        <BellIcon className='w-4 h-4' /> Data Quality
      </div>
      <div className='stat-value text-yellow-600'>{dataQualityCount}</div>
    </div>
  </div>
);
