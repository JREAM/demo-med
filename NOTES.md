# Dev Notes

Use:
```sh
Headers: { "x-api-key": "YOUR_API_KEY" }
```

## Use:

```sh
https://assessment.ksensetech.com/api
```

## Rules:

- Rate limiting: May return 429 errors if you make requests too quickly.
- Intermittent failures: ~8% chance of 500/503 errors (requires retry logic).
- Pagination: Returns 5 patients per page by default (~10 pages, ~50 patients total).
- Inconsistent responses: Occasionally returns data in different formats or with missing fields.

```sh
GET /api/patients  .. ?page=1 (default) ?limit=5 (default, max:20)
```

## Data Sample:

```json
  "data": [
    {
      "patient_id": "DEMO001",
      "name": "TestPatient, John",
      "age": 45,
      "gender": "M",
      "blood_pressure": "120/80",
      "temperature": 98.6,
      "visit_date": "2024-01-15",
      "diagnosis": "Sample_Hypertension",
      "medications": "DemoMed_A 10mg, TestDrug_B 500mg"
    },
    // ... more patients
  ],
  "pagination": {
    "page": 1,
    "limit": 5,
    "total": 50,
    "totalPages": 10,
    "hasNext": true,
    "hasPrevious": false
  },
  "metadata": {
    "timestamp": "2025-07-15T23:01:05.059Z",
    "version": "v1.0",
    requestId: "123"
  }
```

## Tasks

1. Risk Scoring...

### Blood Pressure Risk
```
Note: If systolic and diastolic readings fall into different risk categories, use the higher risk stage for scoring.

Normal (Systolic <120 AND Diastolic <80): 1 points
Elevated (Systolic 120‑129 AND Diastolic <80): 2 points
Stage 1 (Systolic 130‑139 OR Diastolic 80‑89): 3 points
Stage 2 (Systolic ≥140 OR Diastolic ≥90): 4 points
Invalid/Missing Data (0 points):
• Missing systolic or diastolic values (e.g., "150/" or "/90")
• Non-numeric values (e.g., "INVALID", "N/A")
• Null, undefined, or empty values
```

### Temperature Risk
```
Normal (≤99.5°F): 0 points
Low Fever (99.6-100.9°F): 1 point
High Fever (≥‮0.101‬°F): 2 points
Invalid/Missing Data (0 points):
• Non-numeric values (e.g., "TEMP_ERROR", "invalid")
• Null, undefined, or empty values
```


### Age Risk
```
Under 40 (<40 years): 1 points
40-65 (40-65 years, inclusive): 1 point
Over 65 (>65 years): 2 points
Invalid/Missing Data (0 points):
• Null, undefined, or empty values
• Non-numeric strings (e.g., "fifty-three", "unknown")
```

### Total Risk Score
```
Total Risk Score = (BP Score) + (Temp Score) + (Age Score)
```

## Required Outputs

Your solution should be able to produce these outputs based on your data analysis.

```
Alert Lists: Your system should identify patients who meet specific criteria:
High-Risk Patients: Patient IDs with total risk score ≥ 4
Fever Patients: Patient IDs with temperature ≥ 99.6°F
Data Quality Issues: Patient IDs with invalid/missing data (e.g., BP, Age, or Temp is missing/malformed)
```

## Error Notes
Success comes back as the key for `error` or `success`, it should be `status`.

```json
{status: "", message: ""}
{status: "", message: ""}
```

## Post

```sh
curl -X POST https://assessment.ksensetech.com/api/submit-assessment \
  -H "Content-Type: application/json" \
  -H "x-api-key: YOUR_API_KEY" \
  -d '{
    "high_risk_patients": ["DEMO002", "DEMO031"],
    "fever_patients": ["DEMO005", "DEMO021"],
    "data_quality_issues": ["DEMO004", "DEMO007"]
  }'
```

## Deliverables

https://assessment.ksensetech.com/
