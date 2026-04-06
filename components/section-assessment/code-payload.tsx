'use client';

import React from 'react';

interface CodePayloadProps {
  payload: any;
}

export const CodePayload = ({ payload }: CodePayloadProps) => (
  <div>
    <span className='label-text font-bold text-lg mb-2 block'>Payload Preview:</span>
    <pre className='mockup-code bg-[#1a1a1a] text-neutral-content p-4 text-xs max-h-48 overflow-auto'>
      <code>{JSON.stringify(payload, null, 2)}</code>
    </pre>
  </div>
);
