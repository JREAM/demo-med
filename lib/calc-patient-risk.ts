/**
 * Make a unit test for this, eg: $ bun test
 */

export function isInvalidPatient(p: any): boolean {
  // Blood Pressure: {1,3}/{1,3} regex
  const bp = String(p.blood_pressure || '');
  if (!/^\d{1,3}\/\d{1,3}$/.test(bp)) return true;

  // Temperature: numeric decimal
  const tempStr = String(p.temperature || '');
  if (!/^\d{1,3}(\.\d{1,3})?$/.test(tempStr)) return true;

  // Age: 1-3 digits numeric
  const ageStr = String(p.age || '');
  if (!/^\d{1,3}$/.test(ageStr)) return true;

  return false;
}

export function getAgeScore(age: any): number {
  const ageStr = String(age || '');
  if (!/^\d{1,3}$/.test(ageStr)) return 0;
  const a = parseInt(ageStr);
  if (a > 65) return 2;
  if (a >= 40) return 1;
  return 0; // Under 40 = 0 points
}

export function getTempScore(temp: any): number {
  const tempStr = String(temp || '');
  const t = parseFloat(tempStr);
  if (isNaN(t)) return 0;
  if (t >= 101.0) return 2;
  if (t >= 99.6) return 1;
  return 0;
}

export function getBPScore(bp: any): number {
  const bpStr = String(bp || '');
  const parts = bpStr.split('/');
  if (parts.length !== 2) return 0;
  const sys = parseInt(parts[0]);
  const dia = parseInt(parts[1]);
  if (isNaN(sys) || isNaN(dia)) return 0;

  if (sys >= 140 || dia >= 90) return 3; // Stage 2
  if ((sys >= 130 && sys <= 139) || (dia >= 80 && dia <= 89)) return 2; // Stage 1
  if (sys >= 120 && sys <= 129 && dia < 80) return 1; // Elevated
  return 0; // Normal
}

export function getPatientRiskScore(p: any): number {
  return getAgeScore(p.age) + getTempScore(p.temperature) + getBPScore(p.blood_pressure);
}

export function getAssessmentPayload(patients: any[]) {
  return {
    // Threshold is >= 4 based on "Perfect Score" counts
    high_risk_patients: patients.filter((p) => getPatientRiskScore(p) >= 4).map((p) => p.patient_id || p.id),

    // All fevers regardless of other data quality
    fever_patients: patients
      .filter((p) => {
        const t = parseFloat(p.temperature);
        return !isNaN(t) && t >= 99.6;
      })
      .map((p) => p.patient_id || p.id),

    // Strict malformed data check
    data_quality_issues: patients.filter((p) => isInvalidPatient(p)).map((p) => p.patient_id || p.id),
  };
}
