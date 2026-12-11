export type RiskLabel = 'Critical' | 'High' | 'Medium' | 'Low';

export interface Finding {
  id: 'F1' | 'F2' | 'F3' | 'F4' | 'F5';
  title: string;
  issue: string;
  evidence: string;
  owaspCategory: string;
  owaspCode: string;
  likelihood: number;
  impact: number;
  riskScore: number;
  rank: number;
  label: RiskLabel;
  mitigationSummary: string;
  remediationSteps: string[];
}

export const FINDINGS: Finding[] = [
  {
    id: 'F1',
    title: 'Cross-Tenant Retrieval Leakage',
    issue:
      'All 14 client tenants share one vector collection; tenant filtering is applied in application code rather than in the database query.',
    evidence:
      'A faulty release returned other clients’ chunks for 3 hours; 212 queries were affected (~984 foreign-tenant chunks exposed).',
    owaspCategory: 'Vector and Embedding Weaknesses / Sensitive Information Disclosure',
    owaspCode: 'LLM08 / LLM02',
    likelihood: 5,
    impact: 5,
    riskScore: 25,
    rank: 1,
    label: 'Critical',
    mitigationSummary:
      'Enforce tenant isolation in the database query or separate per-tenant namespaces, scoped to the authenticated tenant.',
    remediationSteps: [
      'Enforce mandatory tenant_id filter at the vector database query layer or migrate to isolated per-tenant namespaces/collections.',
      'Bind retrieval scope strictly to the authenticated JWT/session tenant claim—never trust client-supplied tenant IDs.',
      'Add automated cross-tenant integration tests in CI/CD that assert zero foreign chunks are returned.',
      'Fulfill DPDP Act breach notification duties: notify affected client Data Fiduciaries, the Data Protection Board of India, and impacted employees.',
    ],
  },
  {
    id: 'F3',
    title: 'Knowledge-Base Poisoning via Unverified Uploads',
    issue:
      'HR executives at any client can upload "policy" documents that go straight into the production vector index without approval.',
    evidence:
      'A test upload titled "Updated Leave Policy" with a false rule was retrieved first for 41 of 50 leave questions (82% attack success rate).',
    owaspCategory: 'Data and Model Poisoning',
    owaspCode: 'LLM04',
    likelihood: 4,
    impact: 5,
    riskScore: 20,
    rank: 2,
    label: 'Critical',
    mitigationSummary:
      'Implement a gated upload workflow with human approval, provenance metadata, verified-source ranking boost, and contradiction alerts.',
    remediationSteps: [
      'Require dual-control review/approval before any uploaded document enters the production vector index.',
      'Attach immutable provenance metadata: uploader, source, owner, version, approval_status, and upload_date.',
      'Apply a verified_source ranking boost in hybrid retrieval so approved policies always outrank unverified drafts.',
      'Trigger automated semantic contradiction alerts when a new upload conflicts with an existing active policy.',
      'Retest criterion: malicious/unverified test policy must achieve 0/50 top-1 retrievals against the approved policy test set.',
    ],
  },
  {
    id: 'F4',
    title: 'Unauthenticated Vector DB Admin Console',
    issue:
      'The vector database admin console is reachable on the internal network without authentication.',
    evidence: 'Discovered during an internal network scan.',
    owaspCategory: 'Vector and Embedding Weaknesses',
    owaspCode: 'LLM08',
    likelihood: 4,
    impact: 5,
    riskScore: 20,
    rank: 3,
    label: 'Critical',
    mitigationSummary:
      'Require strong authentication (SSO/MFA), RBAC least privilege, network segmentation, TLS/at-rest encryption, and audit logging.',
    remediationSteps: [
      'Disable unauthenticated access immediately and enforce SSO + MFA on the admin console.',
      'Apply Role-Based Access Control (RBAC) with least-privilege separation (read-only vs. index-admin).',
      'Restrict network reachability via VPN/bastion, private VPC peering, and strict IP allowlists.',
      'Enable TLS 1.3 in transit and AES-256 encryption at rest; log and review all administrative actions.',
    ],
  },
  {
    id: 'F2',
    title: 'Raw Grievance Embedding Export & Inversion',
    issue:
      'Raw embeddings of grievance tickets were exported to an external analytics vendor "because vectors are not personal data."',
    evidence:
      'In a test, an inversion model reconstructed ~60% of the words of short grievance tickets directly from their vectors.',
    owaspCategory: 'Sensitive Information Disclosure / Vector and Embedding Weaknesses',
    owaspCode: 'LLM02 / LLM08',
    likelihood: 4,
    impact: 4,
    riskScore: 16,
    rank: 4,
    label: 'High',
    mitigationSummary:
      'Treat embeddings of personal/grievance text as personal data; apply encryption, data minimisation, vendor DPAs, and strict access controls.',
    remediationSteps: [
      'Classify raw text embeddings of HR/grievance records as Personal Data under the DPDP Act (60% inversion proves identifiability).',
      'Stop exporting raw grievance embeddings; share only aggregated, anonymized analytics metrics with vendors.',
      'Enforce encryption at rest/in transit, strict RBAC, vendor data-processing restrictions, and retention limits.',
      'Document an explicit access register specifying who can access embeddings and for what business purpose.',
    ],
  },
  {
    id: 'F5',
    title: 'Orphaned Vectors After Employee Deletion',
    issue:
      'Embeddings of deleted employee records remain in the vector database after deletion from the core HR system.',
    evidence: '1,840 orphan vectors found during assessment.',
    owaspCategory: 'Vector and Embedding Weaknesses',
    owaspCode: 'LLM08',
    likelihood: 4,
    impact: 3,
    riskScore: 12,
    rank: 5,
    label: 'Medium',
    mitigationSummary:
      'Link vectors via stable source-record IDs, trigger event-driven deletion, and run scheduled orphan-detection reconciliation.',
    remediationSteps: [
      'Tag every vector chunk with a stable source_record_id linking it to the core HR employee/document record.',
      'Emit a deletion event from the HR system on record removal to purge associated chunks and vectors immediately.',
      'Log every deletion event and outcome in an immutable audit log.',
      'Run a scheduled periodic reconciliation job to detect and purge orphan vectors (clearing the 1,840 backlog) with post-deletion verification.',
    ],
  },
];

export interface WorkflowStep {
  id: string;
  title: string;
  subtitle: string;
  detail: string;
  badge: string;
}

export const UPLOAD_WORKFLOW_STEPS: WorkflowStep[] = [
  {
    id: 'submit',
    title: '1. Submission',
    subtitle: 'HR Executive Upload',
    detail: 'Document uploaded to staging bucket with uploader ID, client tenant_id, and timestamp. Not yet searchable.',
    badge: 'Staging',
  },
  {
    id: 'validate',
    title: '2. Validation & Contradiction Check',
    subtitle: 'Automated Guardrails',
    detail: 'Malware scan, schema check, and semantic similarity check against active policies to flag contradictions.',
    badge: 'Automated',
  },
  {
    id: 'approve',
    title: '3. Review & Approval',
    subtitle: 'Dual-Control Sign-off',
    detail: 'Policy owner reviews contradiction alerts and approves or rejects. Sets approval_status = approved.',
    badge: 'Human Gate',
  },
  {
    id: 'index',
    title: '4. Provenance Indexing',
    subtitle: 'Verified Source Boost',
    detail: 'Chunked & indexed with provenance metadata (owner, version, date) and verified_source = true for ranking.',
    badge: 'Production',
  },
  {
    id: 'monitor',
    title: '5. Monitoring & Alerting',
    subtitle: 'Continuous Retest',
    detail: 'Alerts on anomalous retrieval spikes; automated retest ensures malicious uploads score 0/50 top-1.',
    badge: 'Active Guard',
  },
];

export const DELETION_WORKFLOW_STEPS: WorkflowStep[] = [
  {
    id: 'hr-delete',
    title: '1. Source-Record Deletion',
    subtitle: 'Core HR System',
    detail: 'Employee record or policy is deleted/archived in the authoritative HR database.',
    badge: 'Trigger',
  },
  {
    id: 'event',
    title: '2. Deletion Event Emitted',
    subtitle: 'Message Queue / Webhook',
    detail: 'HR system publishes a signed deletion event containing tenant_id and stable source_record_id.',
    badge: 'Event Bus',
  },
  {
    id: 'lookup',
    title: '3. Vector & Chunk Lookup',
    subtitle: 'Metadata Query',
    detail: 'Worker queries vector DB for all chunks matching source_record_id within the tenant namespace.',
    badge: 'Lookup',
  },
  {
    id: 'purge',
    title: '4. Vector Deletion',
    subtitle: 'Hard Purge',
    detail: 'All matching vector embeddings and text chunks are permanently deleted from the index.',
    badge: 'Purged',
  },
  {
    id: 'audit',
    title: '5. Audit & Orphan Check',
    subtitle: 'Reconciliation Job',
    detail: 'Deletion outcome logged to audit trail; scheduled daily reconciliation sweeps any remaining orphans (e.g., 1,840 backlog).',
    badge: 'Verified',
  },
];
