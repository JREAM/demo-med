'use client';

import React, { useState, useMemo } from 'react';
import { getAssessmentPayload } from '@/lib/calc-patient-risk';
import { CardsSummary } from './section-assessment/cards-summary';
import { CodePayload } from './section-assessment/code-payload';
import { SubmitInitial } from './section-assessment/submit-initial';
import { SubmitConfirm } from './section-assessment/submit-confirm';

export const SectionAssessment = ({ patients, isComplete }: { patients: any[]; isComplete: boolean }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [submissionResponse, setSubmissionResponse] = useState<any | null>(null);

  const payload = useMemo(() => getAssessmentPayload(patients), [patients]);

  const handleConfirmSubmit = async () => {
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/submit-assessment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      setSubmissionResponse(await res.json());
    } catch (err) {
      setSubmissionResponse({ error: 'Failed to connect to API proxy' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className='card bg-base-100 shadow-xl mt-8 mb-20'>
      <div className='card-body relative overflow-hidden'>
        <h3 className='card-title text-2xl mb-4'>Assessment Summary</h3>
        
        <CardsSummary 
          highRiskCount={payload.high_risk_patients.length}
          feverCount={payload.fever_patients.length}
          dataQualityCount={payload.data_quality_issues.length}
        />

        <div className='space-y-4'>
          <CodePayload payload={payload} />

          <SubmitInitial 
            isComplete={isComplete} 
            isDisabled={showConfirm}
            patientCount={patients.length}
            onClick={() => setShowConfirm(true)}
          />

          {showConfirm && (
            <SubmitConfirm 
              isSubmitting={isSubmitting}
              payload={payload}
              submissionResponse={submissionResponse}
              onConfirm={handleConfirmSubmit}
              onCancel={() => setShowConfirm(false)}
            />
          )}
        </div>
      </div>
    </div>
  );
};
