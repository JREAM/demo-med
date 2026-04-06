'use client';

import { useState, useMemo } from 'react';
import { useFetchAllPages } from '@/hooks/use-fetch-all-pages';
import { 
  ShieldExclamationIcon, 
  CheckCircleIcon,
  ExclamationTriangleIcon,
  HeartIcon
} from '@heroicons/react/24/solid';

import { TableSkeleton } from '@/components/table-skeleton';
import { TablePatient } from '@/components/table-patient';
import { SectionAssessment } from '@/components/section-assessment';

export default function Home() {
  const { data: patients, isComplete, isFetching: isLoading, error, clearSession } = useFetchAllPages('/api/patients', 'cached_patients_data');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const currentPatients = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return patients.slice(start, start + pageSize);
  }, [patients, currentPage]);

  return (
    <div className='container mx-auto max-w-5xl my-10 font-sans p-4'>
      <div className='flex justify-between items-center mb-6'>
        <h2 className='text-3xl font-bold text-base-content flex items-center gap-2'>
          <HeartIcon className='w-8 h-8 text-red-600' /> Patient Records
        </h2>
        <button className='btn btn-sm btn-outline' onClick={clearSession}>Clear Session</button>
      </div>

      <div className='bg-base-100 p-6 rounded-box shadow-2xl'>
        {patients.length > 0 ? (
          <>
            <div className='flex flex-col sm:flex-row justify-between items-center mb-6 gap-4'>
              <div className='join shadow-sm'>
                {Array.from({ length: Math.ceil(patients.length / pageSize) }, (_, i) => i + 1).map((num) => (
                  <button key={num} onClick={() => setCurrentPage(num)} className={`join-item btn btn-sm ${currentPage === num ? 'btn-active' : ''}`}>{num}</button>
                ))}
              </div>
              <div className='flex items-center gap-2'>
                {!isComplete && !error && (
                  <div className='badge badge-info bg-blue-600 text-white font-bold py-3 px-4 flex items-center gap-2 shadow-md border-none'>
                    <span className='loading loading-spinner loading-xs'></span>
                    <span>Syncing Records...</span>
                  </div>
                )}
                {isComplete && !error && (
                  <div className='badge badge-success bg-green-600 text-white font-bold py-3 px-4 flex items-center gap-2 shadow-md border-none'>
                    <CheckCircleIcon className='w-4 h-4' />
                    <span>Ready</span>
                  </div>
                )}
                {error && (
                  <button 
                    onClick={() => window.location.reload()} 
                    className='btn btn-xs bg-orange-600 hover:bg-orange-700 text-white border-none shadow-md font-bold px-3'
                  >
                    <ExclamationTriangleIcon className='w-3 h-3' />
                    <span>Retry Fetch</span>
                  </button>
                )}
              </div>
            </div>
            
            <TablePatient patients={currentPatients} />
          </>
        ) : <TableSkeleton />}
      </div>
      <SectionAssessment patients={patients} isComplete={isComplete} />
    </div>
  );
}
