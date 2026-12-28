# DocuMind AI Product Dossier

**Private, source-grounded answers for internal knowledge**  
Prepared by Dan Swah Kilumu, CPO & COO | Academic project

## Executive Summary

DocuMind AI is a proposed private knowledge assistant for small and medium-sized businesses, law firms, clinics, and human resources teams. It helps authorized employees ask questions in plain language and find answers in their organization's approved documents. Each answer is intended to show its evidence by document, page, and paragraph, so a person can check the original wording.

Many organizations rely on shared drives, policies, contracts, spreadsheets, and internal manuals that are difficult to search consistently. Staff spend time locating the latest information, repeating answers, or asking colleagues to find a source. Sending confidential material to an unapproved public AI service can also create privacy and governance concerns. DocuMind AI addresses these needs with a private, document-grounded workflow. Retrieval-Augmented Generation (RAG) can reduce unsupported answers, but it does not guarantee perfect accuracy; users must verify important results against the cited source.

## Functional RAG Architecture

The following describes the product in client-friendly terms, rather than a specific technical implementation.

1. **Ingestion:** An authorized user uploads approved PDF, Word, or Excel documents. The service validates files and reports processing errors.
2. **Encryption and preparation:** Documents are handled through an encrypted workflow. Text is extracted and divided into meaningful sections, or "chunks," so a question can retrieve relevant passages rather than an entire folder.
3. **Private vector search:** The sections are converted into search representations and placed in a private index configured for the customer deployment. When a user asks a question, retrieval finds passages that are semantically relevant.
4. **Grounded answer and citation:** A language model drafts a response using retrieved passages. The interface returns the answer with the source document, page, and paragraph, and a source link when available. If evidence is insufficient, the intended behavior is to say so rather than treat a guess as verified.

The workflow is designed to make answers traceable. It cannot promise zero errors; source review and human judgment remain essential.

## Use Cases and Example KPIs

The KPIs below are **illustrative targets for a pilot**, not measured results or guaranteed savings. Record a baseline first, then compare the same task and user group during a pilot.

### Small and Medium-Sized Businesses (SMEs)

- **Business problem:** Staff repeatedly search process manuals and shared files for operational answers.
- **Expected deliverables:** Searchable internal policies and procedures; cited answers; a simple feedback path for missing or outdated information.
- **Example KPI target:** Reduce the median time to find an internal answer from 15 minutes to 3 minutes (80% less search time).

### Law Firms

- **Business problem:** Locating a clause and confirming its exact context across lengthy contracts can slow review.
- **Expected deliverables:** Clause summaries grounded in contract text; citations to the source file, page, and paragraph; links for direct review.
- **Example KPI target:** Reduce the time to locate a specified clause from 20 minutes to 5 minutes (75% less lookup time), while retaining lawyer review.

### Clinics and Healthcare Teams

- **Business problem:** Staff may need to locate administrative policies and internal procedures while coordinating time-sensitive work.
- **Expected deliverables:** Cited retrieval of approved administrative documents, clear version identification, and escalation when no relevant source is found.
- **Example KPI target:** Reduce an administrative protocol lookup from 10 minutes to 2 minutes (80% less search time). This is not a target for diagnosis or clinical decision-making.

### Human Resources (HR)

- **Business problem:** HR teams answer recurring questions about leave, benefits, and internal procedures using multiple documents.
- **Expected deliverables:** Cited responses based on approved HR policies; clear links to the applicable source; a process to flag policy conflicts or stale documents.
- **Example KPI target:** Reduce a routine policy lookup from 10 minutes to 2 minutes (80% less search time), subject to baseline measurement.

## Data Governance, Privacy, and Security

- **Roles and purpose:** The customer should identify its controller/processor roles and lawful purposes for the intended use. The service provider's role and obligations must be documented in applicable agreements; using the product alone does not make an organization GDPR-compliant.
- **Data minimization:** Import only documents and personal data necessary for a defined use case. Restrict access to authorized users and review permissions as roles change.
- **Retention and deletion:** Set a documented retention schedule, deletion request process, and rules for backups and connected providers before production use. Do not promise deletion timing until the process has been implemented and verified.
- **Security controls:** Document encryption in transit and at rest, key management, authentication, authorization, logging, incident handling, and recovery controls for the selected deployment. Validate these controls before making security commitments.
- **Hosting and subprocessors:** European hosting, private cloud, or on-premise deployment may be considered where supported by the selected plan and architecture. Providers such as Microsoft Azure, Mistral AI, or Pinecone are examples of possible technical subprocessors, not a confirmed production list. Verify actual data flows, locations, contracts, and transfer safeguards before onboarding real data.
- **Demo safety:** The academic demonstration should use fictional or non-sensitive documents only. Legal and privacy teams should review a production deployment and its notices, contracts, and data-processing arrangements.

## Three-Phase Product Roadmap

### Phase 1 - MVP Starter

Deliver a focused evaluation experience: upload supported documents, ask questions in an internal chat, display source citations, and capture basic feedback. Establish clear demo data boundaries and test retrieval quality with non-sensitive sample files. Starter limits in the current project brief are 50 documents, 3 users, and 500 requests per month; verify final commercial terms with the business owner.

### Phase 2 - Growth Pro

Support larger teams and recurring workflows with improved document organization, permission management, onboarding guidance, quality monitoring, and clearer administrative controls. Pro limits in the current project brief are 1,000 documents, 15 users, and unlimited requests; validate the pricing and request policy before publication.

### Phase 3 - Enterprise

Evaluate customer-specific deployment and governance requirements, including on-premise or private-cloud options, SSO, a dedicated API, and larger-scale administration. Complete security, privacy, operational, and legal reviews for each supported configuration before representing it as generally available.

---

**Document status:** Academic product concept. Product limits, architecture, security controls, legal terms, subprocessors, and commercial availability require validation by the relevant project owners before production use.
