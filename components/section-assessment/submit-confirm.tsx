'use client';

import React from 'react';

interface SubmitConfirmProps {
  isSubmitting: boolean;
  payload: any;
  submissionResponse: any | null;
  onConfirm: () => void;
  onCancel: () => void;
}

export const SubmitConfirm = ({ 
  isSubmitting, 
  payload, 
  submissionResponse, 
  onConfirm, 
  onCancel 
}: SubmitConfirmProps) => (
  <div className='bg-base-200 p-6 rounded-xl border-2 border-base-300 animate-in slide-in-from-top duration-300'>
    <div className='flex flex-col md:flex-row gap-6 justify-between items-start md:items-center'>
      <div className='flex-1 space-y-1'>
        <div className='font-bold text-lg'>Confirm Submission:</div>
        <div className='text-sm italic opacity-70'>
          Check the web dev console to confirm posting (to check escape characters and format).
        </div>
      </div>
      <div className='flex flex-row gap-2 md:w-[66%] justify-end'>
        <button className='btn btn-sm btn-outline flex-1' onClick={() => console.log('POST Raw Data:', payload)}>
          Console Log
        </button>
        <button className='btn btn-sm btn-primary px-6 flex-1' onClick={onConfirm} disabled={isSubmitting}>
          {isSubmitting ? <span className='loading loading-spinner loading-xs'></span> : 'POST'}
        </button>
        <button className='btn btn-sm btn-ghost flex-1' onClick={onCancel} disabled={isSubmitting}>
          Cancel
        </button>
      </div>
    </div>

    {(isSubmitting || submissionResponse) && (
      <div className='mt-6 border-t border-base-300 pt-6'>
        <div className='flex items-center gap-2 mb-2 font-bold'>
          Response: {isSubmitting && <span className='loading loading-dots loading-xs'></span>}
        </div>
        <pre className='mockup-code bg-black text-green-400 p-4 text-xs min-h-[80px] overflow-auto'>
          {isSubmitting ? <code>waiting for response...</code> : <code>{JSON.stringify(submissionResponse, null, 2)}</code>}
        </pre>
      </div>
    )}
  </div>
);
