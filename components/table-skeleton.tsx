'use client';

import React from 'react';

export const TableSkeleton = () => (
  <div className='overflow-x-auto'>
    <table className='table w-full'>
      <thead>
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
        {[...Array(5)].map((_, i) => (
          <tr key={i}>
            <td className='flex items-center gap-3'>
              <div className='skeleton w-10 h-10 rounded-full shrink-0'></div>
              <div className='space-y-1'>
                <div className='skeleton h-4 w-32'></div>
                <div className='skeleton h-3 w-16'></div>
              </div>
            </td>
            <td><div className='skeleton h-4 w-10 mx-auto'></div></td>
            <td>
              <div className='skeleton h-3 w-20 mb-1'></div>
              <div className='skeleton h-3 w-20'></div>
            </td>
            <td>
              <div className='skeleton h-3 w-24 mb-1'></div>
              <div className='skeleton h-3 w-24'></div>
            </td>
            <td><div className='skeleton h-4 w-20 mx-auto'></div></td>
            <td><div className='skeleton h-4 w-8 mx-auto'></div></td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
