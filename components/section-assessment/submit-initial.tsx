'use client';

import React from 'react';

interface SubmitInitialProps {
  isComplete: boolean;
  isDisabled: boolean;
  patientCount: number;
  onClick: () => void;
}

export const SubmitInitial = ({ isComplete, isDisabled, patientCount, onClick }: SubmitInitialProps) => (
  <div className='card-actions'>
    <button
      className='btn btn-lg w-full transition-all active:scale-95 shadow-md'
      disabled={!isComplete || isDisabled}
      onClick={onClick}
    >
      {isComplete ? 'Submit Final Assessment' : `Loading Data (${patientCount})...`}
    </button>
  </div>
);
