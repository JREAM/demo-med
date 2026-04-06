'use client';

import React from 'react';
import { 
  FireIcon, 
  ExclamationTriangleIcon 
} from '@heroicons/react/24/solid';
import { getPatientRiskScore as getPatientRisk } from '@/lib/calc-patient-risk';

// Simple MM/DD/YYYY formatter
function formatDate(dateStr: string) {
  if (!dateStr) return 'N/A';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  const [year, month, day] = parts;
  return `${month}/${day}/${year}`;
}

export const TablePatient = ({ patients }: { patients: any[] }) => (
  <div className='overflow-x-auto'>
    <table className='table w-full border-collapse'>
      <thead className='bg-base-200'>
        <tr>
          <th>Patient</th>
          <th className='text-center'></th>
          <th>Vitals</th>
          <th>Plan</th>
          <th className='text-center'>Visit</th>
          <th className='text-center'>Risk</th>
        </tr>
      </thead>
      <tbody>
        {patients.map((p, i) => {
          const bpRegex = /^\d{1,3}\/\d{1,3}$/;
          const bpInvalid = !bpRegex.test(p.blood_pressure || '');
          const tempRegex = /^\d{1,3}(\.\d{1,3})?$/;
          const tempInvalid = !tempRegex.test(String(p.temperature || ''));
          const ageInvalid = !/^\d{1,3}$/.test(String(p.age || ''));
          const gender = (p.gender || '').toUpperCase();
          const genderInvalid = gender !== 'M' && gender !== 'F';

          const bpParts = (p.blood_pressure || '').split('/');
          const sys = parseInt(bpParts[0]);
          const dia = parseInt(bpParts[1]);
          const bpRisk = !bpInvalid && (sys >= 120 || dia >= 80);
          const tempValue = parseFloat(p.temperature);
          const tempRisk = !tempInvalid && tempValue >= 99.6;
          const riskScore = getPatientRisk(p);

          return (
            <tr key={p.id || i} className='hover'>
              <td>
                <div className='flex items-center gap-3'>
                  <div className="avatar">
                    <div className="mask mask-circle w-10 h-10">
                      <img src={`https://i.pravatar.cc/75?u=${p.patient_id || p.id}`} alt="Patient Avatar" />
                    </div>
                  </div>
                  <div>
                    <div className='font-bold leading-tight'>{p.name}</div>
                    <div className='text-[10px] opacity-50 uppercase tracking-tighter'>{p.patient_id || p.id}</div>
                  </div>
                </div>
              </td>
              <td className='text-center whitespace-nowrap text-[11px] leading-tight'>
                <div className='flex items-center justify-center gap-0.5'>
                  {ageInvalid ? <ExclamationTriangleIcon className='w-3.5 h-3.5 text-warning' /> : p.age}
                  <span>/</span>
                  {genderInvalid ? <ExclamationTriangleIcon className='w-3.5 h-3.5 text-warning' /> : p.gender}
                </div>
              </td>
              <td>
                <div className='grid grid-cols-[32px_1fr] gap-x-1 text-[11px] leading-tight items-center'>
                  <span className='font-bold'>Temp:</span>
                  <div className={`${tempRisk ? 'text-red-700 font-bold' : ''} flex items-center gap-1`}>
                    {tempInvalid ? <ExclamationTriangleIcon className='w-3 h-3 text-warning' /> : p.temperature}
                    {tempRisk && <FireIcon className='w-3 h-3' />}
                  </div>
                  <span className='font-bold'>BP:</span>
                  <div className={`${bpRisk ? 'text-orange-700 font-bold' : ''}`}>
                    {bpInvalid ? <ExclamationTriangleIcon className='w-3 h-3 text-warning' /> : p.blood_pressure}
                  </div>
                </div>
              </td>
              <td className='text-[11px] leading-tight max-w-[180px]'>
                <div className='grid grid-cols-[32px_1fr] gap-x-1'>
                  <span className='font-bold'>Diag:</span>
                  <span className='truncate'>{p.diagnosis || 'N/A'}</span>
                  <span className='font-bold'>Meds:</span>
                  <span className='truncate'>{p.medications || 'N/A'}</span>
                </div>
              </td>
              <td className='text-center text-[10px] opacity-70 whitespace-nowrap'>
                {formatDate(p.visit_date)}
              </td>
              <td className='text-center'>
                <div className={`badge ${riskScore >= 4 ? 'bg-red-600 text-white font-bold border-none shadow-sm' : 'bg-base-200'}`}>
                  {riskScore}
                </div>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  </div>
);
