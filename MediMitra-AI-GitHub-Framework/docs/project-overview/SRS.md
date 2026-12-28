# MediMitra AI
## Software Requirements Specification (SRS) — Visual Edition

**Version:** 1.1  
**Status:** Draft for team approval  
**Date:** 28 December 2026  
**Purpose:** Jury presentation, implementation alignment, and Antigravity project context

> **Source-of-truth rule:** This document records the project concept and requirements confirmed in the team's project discussions. Any item labelled **PROPOSED**, **OPEN**, or **NOT IN CURRENT SCOPE** is not an approved feature. Antigravity and contributors must not silently convert such items into implemented facts. If information is missing, ask the team or record an assumption explicitly.

---

# 1. Executive Summary

MediMitra AI is a proposed multilingual, multi-channel healthcare assistance platform for patients, caregivers, elderly users, and healthcare professionals. It aims to make general healthcare-related information and assistance easier to access for people who may face language barriers, limited digital familiarity, or difficulty using text-heavy applications.

The planned access channels are:
- **Web interface:** users submit text-based healthcare-related queries.
- **AI conversation:** the system interprets a user's request and provides general informational assistance within safety boundaries.
- **AI-assisted phone call:** especially useful for elderly users or people who prefer to explain their concern verbally.
- **WhatsApp:** messaging-based access for users who prefer chat.

MediMitra AI is an information and assistance platform. It is not a substitute for a qualified healthcare professional, clinical examination, diagnosis, treatment, or emergency service.

## 1.1 One-sentence project definition

**MediMitra AI makes general healthcare assistance more accessible through multilingual AI conversations across web, phone-call, and WhatsApp channels.**

## 1.2 Jury-facing value proposition

One healthcare-assistance service, multiple familiar ways to communicate: type on the web, speak over a phone call, or message through WhatsApp, with regional-language support and explicit safety boundaries.

---

# 2. Problem Definition

## 2.1 Problem background

Users seeking healthcare-related information may face several access barriers:
- They may be more comfortable speaking or reading in an Indian regional language than in English.
- They may have difficulty using text-heavy applications or navigating complex interfaces.
- Elderly users may find it easier to call a number and explain their concern than to type into an application.
- Patients and caregivers may want a simple way to ask general healthcare questions.
- A single interaction channel does not suit every user's needs or abilities.

These statements describe the problem context motivating this project. They are not quantified research findings. Do not add statistics or claim measured impact unless the team supplies evidence.

## 2.2 Formal problem statement

Patients, caregivers, elderly people, and other users may face difficulty accessing understandable healthcare-related information and assistance because of language barriers, limited digital familiarity, and the inconvenience of relying on a single interaction channel.

There is a need for an accessible, multilingual healthcare assistance platform through which users can seek general healthcare information and describe their concerns using a web interface, conversational AI, phone calls, or WhatsApp. The platform should communicate clearly, support appropriate urgent-care guidance, and avoid presenting AI-generated information as a confirmed medical diagnosis or a substitute for professional care.

## 2.3 Problem-to-solution mapping

| User problem | MediMitra AI response |
|---|---|
| User is more comfortable in a regional language | Provide a configurable set of supported Indian languages |
| User is uncomfortable typing | Provide a proposed phone-call voice interaction |
| User prefers messaging | Provide WhatsApp interaction when integration is configured |
| User needs general healthcare information | Provide AI-assisted informational conversation |
| User may describe a potentially urgent concern | Prioritize clear advice to seek appropriate professional/emergency assistance |
| User may misunderstand AI authority | Clearly communicate limitations; do not claim diagnosis or clinician review |

## 2.4 Problem boundary

MediMitra AI addresses accessibility to general healthcare information and assistance. It does **not** claim to solve healthcare availability, provide clinical diagnosis, prescribe treatment, dispatch emergency services, or replace doctors.

---

# 3. Objectives

## 3.1 Primary objective

Develop a multilingual, multi-channel AI-assisted healthcare information and support platform that makes general healthcare assistance more accessible to patients, caregivers, elderly users, and healthcare professionals.

## 3.2 Specific objectives

1. Provide a simple web interface for healthcare-assistance interactions.
2. Support multiple Indian regional languages, with the initial language list approved by the team.
3. Provide AI-assisted conversation for general healthcare information.
4. Enable users, especially elderly users, to describe concerns through a phone-call channel.
5. Enable users to interact through WhatsApp messaging.
6. Return understandable responses through the channel used by the user.
7. Detect potentially urgent input and prioritize suitable urgent-care guidance.
8. Avoid diagnosis claims, autonomous prescribing, or dosage-change instructions.
9. Protect user information and minimize data collection.
10. Use a modular design that can be tested and extended.

## 3.3 Intended outcomes (not guaranteed results)

- More accessible general healthcare information.
- Regional-language interaction options.
- An alternative to text-only interaction.
- Messaging and voice access options.
- Clearer communication of AI limitations and urgent-care guidance.

---

# 4. Scope

## 4.1 In scope

- Web-based user interface.
- Text-based healthcare-assistance requests.
- AI-assisted informational responses.
- Configurable multi-language support.
- Phone-call interaction, subject to telephony integration.
- Speech-to-text and text-to-speech where supported.
- WhatsApp messaging, subject to approved integration.
- Backend APIs and request orchestration.
- Database for approved, necessary application data.
- Safety messaging for potentially urgent concerns.
- Error handling for unavailable services.

## 4.2 Out of scope unless separately approved

- Confirmed medical diagnosis.
- Autonomous prescription or dosage modification.
- Replacement of clinician consultation or examination.
- Emergency dispatch or guaranteed emergency-service connection.
- Guaranteed appointment, ambulance, or hospital booking.
- Access to official medical records.
- Clinical decision support for healthcare professionals.
- Continuous patient monitoring or medical-device integration.
- Claims of regulatory or clinical certification.

## 4.3 Scope diagram

```mermaid
flowchart TB
    U["Patients / Caregivers / Elderly Users"] --> M["MediMitra AI"]
    H["Healthcare Professionals"] -. "Potential user group; workflow not finalized" .-> M

    subgraph IN["IN SCOPE"]
      W["Web text interface"]
      A["AI-assisted general information"]
      L["Supported Indian languages"]
      V["Phone-call interaction"]
      Q["WhatsApp messaging"]
      S["Urgent-care safety messaging"]
    end

    M --> W
    M --> A
    M --> L
    M --> V
    M --> Q
    M --> S

    subgraph OUT["OUT OF SCOPE / NOT CLAIMED"]
      D["Confirmed diagnosis"]
      P["Autonomous prescribing"]
      E["Emergency dispatch"]
      C["Replacement for clinician"]
      R["Official medical-record integration"]
    end

    M -. "Does not provide" .-> D
    M -. "Does not provide" .-> P
    M -. "Does not provide" .-> E
    M -. "Does not replace" .-> C
    M -. "Not included in current scope" .-> R
```

---

# 5. Stakeholders and User Classes

| User class | Need | Primary interaction |
|---|---|---|
| Patient | Ask general healthcare-related questions | Web, phone, WhatsApp |
| Caregiver | Seek information while assisting another person | Web, phone, WhatsApp |
| Elderly user | Explain concern with minimal typing/navigation | Phone-call channel; simple web interaction |
| Healthcare professional | Potential interaction or review use case | **OPEN:** exact workflow not finalized |
| Project team | Build, integrate, test, and maintain system | Development tools and project documentation |
| Jury / evaluator | Understand problem, solution, scope, and demo | Presentation and live demonstration |

---

# 6. System Context and Architecture

## 6.1 System context diagram

```mermaid
flowchart LR
    Patient["Patient"]
    Caregiver["Caregiver"]
    Elderly["Elderly User"]
    HCP["Healthcare Professional<br/>(workflow open)"]

    Web["Web UI"]
    Phone["Phone / Telephony"]
    WA["WhatsApp Platform"]

    Backend["MediMitra Backend<br/>API + Orchestration"]
    AI["AI Service<br/>Language + Healthcare Information + Safety"]
    DB[("Application Database")]
    STT["Speech-to-Text"]
    TTS["Text-to-Speech"]

    Patient --> Web
    Caregiver --> Web
    Elderly --> Phone
    Patient --> WA
    Caregiver --> WA
    HCP -.-> Web

    Web <--> Backend
    Phone <--> Backend
    WA <--> Backend
    Backend <--> AI
    Backend <--> DB
    Phone <--> STT
    Backend <--> TTS
    STT --> Backend
    TTS --> Phone
```

**Diagram interpretation:** Users interact through one of the supported channels. The backend coordinates requests and data access. The AI service produces informational responses with safety controls. Voice-specific speech services are used where the phone channel requires them. Exact providers and deployment topology are implementation decisions.

## 6.2 Logical component responsibilities

| Component | Responsibility | Owner in team plan |
|---|---|---|
| Frontend | Web UI, input, language selection, response display | Javali |
| Backend + database | APIs, validation, orchestration, persistence, access control | Naresh |
| AI service | Language-aware interpretation, response generation, safety behavior | Donny |
| Voice + WhatsApp | Telephony, speech integration, WhatsApp channel | Ruchitha |

These are the current team-workstream assignments from project planning; task ownership may be adjusted by the team.

## 6.3 Proposed request sequence

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant Channel as Web / Voice / WhatsApp
    participant API as Backend API
    participant AI as AI Service
    participant DB as Database

    User->>Channel: Submit question or describe concern
    Channel->>API: Send normalized request + channel metadata
    API->>API: Validate request and session
    API->>AI: Send user input + language/context
    AI->>AI: Interpret request and apply safety policy
    AI-->>API: Informational response + safety status
    opt Approved persistence is enabled
        API->>DB: Store permitted session/application data
        DB-->>API: Persistence result
    end
    API-->>Channel: Response or clear error
    Channel-->>User: Display / speak / send response
```

**Important:** This sequence is a logical flow. It does not assert that all channels or database persistence are already implemented.

---

# 7. Activity Diagrams

## 7.1 Main user activity — all channels

```mermaid
flowchart TD
    A([Start]) --> B["User chooses an access channel"]
    B --> C{"Which channel?"}
    C -->|Web| D["Enter text query"]
    C -->|Phone| E["Speak concern"]
    C -->|WhatsApp| F["Send message"]
    D --> G["Backend receives request"]
    E --> H["Speech-to-text, if configured"]
    H --> G
    F --> G
    G --> I["Validate request and session"]
    I --> J{"Valid request?"}
    J -->|No| K["Return clear error / ask user to retry"]
    K --> Z([End])
    J -->|Yes| L["Identify or use selected language"]
    L --> M["Send request to AI service"]
    M --> N["Interpret request and apply safety policy"]
    N --> O{"Potentially urgent concern?"}
    O -->|Yes| P["Prioritize urgent-care guidance"]
    O -->|No| Q["Generate general informational response"]
    P --> R["Backend formats channel response"]
    Q --> R
    R --> S{"Channel"}
    S -->|Web| T["Display response"]
    S -->|Phone| U["Speak response, if TTS configured"]
    S -->|WhatsApp| V["Send WhatsApp reply"]
    T --> Z
    U --> Z
    V --> Z
```

## 7.2 AI request activity

```mermaid
flowchart TD
    A([AI receives request]) --> B["Read user input and available context"]
    B --> C["Determine language or use selected language"]
    C --> D{"Language supported?"}
    D -->|No / uncertain| E["Ask user to select or use supported language"]
    E --> Z([Return])
    D -->|Yes| F["Interpret user's intent"]
    F --> G["Apply healthcare safety policy"]
    G --> H{"Potentially urgent indicators?"}
    H -->|Yes| I["Prepare concise urgent-care guidance"]
    H -->|No| J["Prepare general informational response"]
    I --> K["Check response boundaries"]
    J --> K
    K --> L{"Would response diagnose, prescribe, or overclaim?"}
    L -->|Yes| M["Revise or refuse unsafe portion; state limitation"]
    L -->|No| N["Finalize response"]
    M --> O["Return response + safety status"]
    N --> O
    O --> Z([Return to backend])
```

## 7.3 Phone-call activity

```mermaid
flowchart TD
    A([Caller dials configured number]) --> B["Telephony system answers"]
    B --> C["Identify service as AI-assisted"]
    C --> D["Prompt caller to explain concern"]
    D --> E["Capture caller speech"]
    E --> F["Speech-to-text, if configured"]
    F --> G{"Speech understood?"}
    G -->|No| H["Ask caller to repeat or rephrase"]
    H --> E
    G -->|Yes| I["Send text + language/context to backend"]
    I --> J["AI processes request with safety policy"]
    J --> K{"Potentially urgent concern?"}
    K -->|Yes| L["Provide urgent-care guidance promptly"]
    K -->|No| M["Generate general informational response"]
    L --> N["Text-to-speech, if configured"]
    M --> N
    N --> O["Speak response to caller"]
    O --> P([End / caller may continue])
```

## 7.4 WhatsApp activity

```mermaid
flowchart TD
    A([User sends WhatsApp message]) --> B["WhatsApp integration receives webhook"]
    B --> C["Backend validates event and sender/session"]
    C --> D{"Supported message?"}
    D -->|No| E["Send supported-format guidance, if possible"]
    E --> Z([End])
    D -->|Yes| F["Normalize message and language context"]
    F --> G["Send to AI service"]
    G --> H["AI applies safety policy and generates response"]
    H --> I["Backend prepares outbound message"]
    I --> J["WhatsApp API sends reply"]
    J --> K{"Provider accepted request?"}
    K -->|No| L["Record failure and avoid claiming delivery"]
    K -->|Yes| M["Report send result according to provider status"]
    L --> Z
    M --> Z
```

## 7.5 Error-handling activity

```mermaid
flowchart TD
    A([Request begins]) --> B["Call required component"]
    B --> C{"Component responds?"}
    C -->|Yes| D["Validate response"]
    D --> E{"Response valid?"}
    E -->|Yes| F["Continue workflow"]
    E -->|No| G["Return controlled error"]
    C -->|No / timeout| H["Apply timeout or retry policy"]
    H --> I{"Safe retry available?"}
    I -->|Yes| B
    I -->|No| G
    G --> J["Show/speak clear failure message"]
    J --> K["Log technical status without unnecessary health data"]
    K --> L([End])
    F --> L
```

---

# 8. Functional Requirements

Priority: **Must** = required for the defined release baseline; **Should** = desirable; **Could** = optional. Items dependent on an external integration are conditional on that integration being configured.

## 8.1 Web and user interaction

| ID | Requirement | Priority |
|---|---|---|
| FR-001 | The system shall provide a user-facing web interface. | Must |
| FR-002 | The system shall accept text-based healthcare-related queries. | Must |
| FR-003 | The system shall display the response in the conversation interface. | Must |
| FR-004 | The interface should provide clear prompts and readable responses for varied digital literacy. | Should |
| FR-005 | The system shall communicate request failures clearly. | Must |

## 8.2 Language support

| ID | Requirement | Priority |
|---|---|---|
| FR-006 | The system shall support a configurable set of languages. | Must |
| FR-007 | The system shall allow language selection where the channel supports it. | Must |
| FR-008 | The system should detect incoming message language where supported. | Should |
| FR-009 | The system shall respond in the selected or reliably identified supported language. | Must |
| FR-010 | The system shall ask for clarification when the language is unsupported or uncertain. | Must |
| FR-011 | The system should use clear wording and avoid unnecessary jargon. | Should |

**OPEN:** Initial languages, dialects, scripts, and acceptance tests must be selected by the team.

## 8.3 AI healthcare information and safety

| ID | Requirement | Priority |
|---|---|---|
| FR-012 | The system shall accept general healthcare-related questions and descriptions of concerns. | Must |
| FR-013 | The AI service shall generate relevant informational responses. | Must |
| FR-014 | The system shall state that responses are informational and not a confirmed diagnosis. | Must |
| FR-015 | The system shall not present itself as a replacement for a qualified healthcare professional. | Must |
| FR-016 | The system shall not autonomously prescribe medication or recommend changes to prescribed dosage. | Must |
| FR-017 | The system should ask concise clarifying questions or state uncertainty when information is insufficient. | Should |
| FR-018 | The system shall not fabricate medical facts, provider availability, or completed actions. | Must |
| FR-019 | The system shall communicate relevant uncertainty and limitations. | Must |
| FR-020 | The system shall assess inputs for language that may indicate a potentially urgent concern. | Must |
| FR-021 | For a potentially urgent concern, the system shall prioritize advice to seek immediate appropriate professional or emergency assistance. | Must |
| FR-022 | Non-essential conversation shall not delay urgent-care guidance. | Must |
| FR-023 | The system shall not claim emergency services were contacted unless a verified integration confirms it. | Must |
| FR-024 | The system shall not claim clinician review unless it occurred. | Must |
| FR-025 | The system should offer a clear way to stop the AI interaction and seek human assistance. | Should |

## 8.4 Voice-call channel

| ID | Requirement | Priority |
|---|---|---|
| FR-026 | The system shall provide phone interaction when telephony is configured and available. | Must |
| FR-027 | A caller shall be able to describe a concern verbally. | Must |
| FR-028 | Spoken prompts and responses should be available in supported languages where speech services permit. | Should |
| FR-029 | Caller speech shall be converted to text when STT is used. | Must |
| FR-030 | Generated text should be converted to speech when TTS is enabled. | Should |
| FR-031 | The system shall ask for repetition or rephrasing when speech is not understood. | Must |
| FR-032 | The voice channel shall provide urgent-care guidance for potentially urgent concerns. | Must |
| FR-033 | The system shall disclose that the caller is interacting with an AI-assisted service. | Must |

## 8.5 WhatsApp channel

| ID | Requirement | Priority |
|---|---|---|
| FR-034 | The system shall support WhatsApp messaging when an approved integration is configured. | Must |
| FR-035 | The backend shall receive incoming messages through the configured integration. | Must |
| FR-036 | The backend shall route supported messages through the AI service. | Must |
| FR-037 | The system shall return a response through the same WhatsApp conversation where the integration permits. | Must |
| FR-038 | Unsupported message types should receive clear guidance. | Should |
| FR-039 | The system shall not claim delivery/read status unless provided by the platform/provider. | Must |

## 8.6 Backend, data, and sessions

| ID | Requirement | Priority |
|---|---|---|
| FR-040 | The backend shall expose interfaces required by supported channels and AI components. | Must |
| FR-041 | The backend shall validate incoming requests. | Must |
| FR-042 | The backend shall coordinate channel, AI, and data operations. | Must |
| FR-043 | The backend shall return structured success and error responses. | Must |
| FR-044 | The system shall store only data required for approved functions. | Must |
| FR-045 | Access to stored user information shall be restricted. | Must |
| FR-046 | Operational logs should avoid unnecessary sensitive health information. | Should |
| FR-047 | Downstream failures shall not produce fabricated success responses. | Must |
| FR-048 | Messages shall be associated with the correct active session/conversation. | Must |
| FR-049 | The system should maintain sufficient active-conversation context. | Should |
| FR-050 | The system shall prevent one user from accessing another user's private conversation. | Must |
| FR-051 | Expired or invalid sessions shall be handled safely. | Must |

---

# 9. Non-Functional Requirements

| ID | Category | Requirement |
|---|---|---|
| NFR-001 | Usability | Interface should be simple for users with varied digital literacy. |
| NFR-002 | Accessibility | Important controls and messages should work on common screen sizes. |
| NFR-003 | Language | Language preference should be maintained during an active conversation where feasible. |
| NFR-004 | Performance | Response-time targets must be set and tested against the actual deployment environment. |
| NFR-005 | Availability | Service failures shall be communicated clearly. |
| NFR-006 | Security | Client/backend communication shall use secure transport. |
| NFR-007 | Security | Secrets shall not be embedded in public frontend code or committed to source control. |
| NFR-008 | Privacy | Collect only information necessary for the approved use case. |
| NFR-009 | Privacy | Disclose relevant data collection and processing practices. |
| NFR-010 | Privacy | Restrict access to stored user information. |
| NFR-011 | Reliability | Handle malformed input and downstream failures gracefully. |
| NFR-012 | Maintainability | Keep frontend, backend, AI, and communication modules separable through documented interfaces. |
| NFR-013 | Testability | Requirements, especially safety-critical behavior, shall have repeatable tests. |
| NFR-014 | Extensibility | Architecture should allow additional languages and channels without full redesign. |
| NFR-015 | Auditability | Record important technical outcomes without unnecessary sensitive content. |
| NFR-016 | Safety | AI responses shall follow healthcare boundaries and avoid unsupported certainty. |

Numeric performance, concurrency, availability, and recovery objectives are **OPEN** until the team defines hosting and load expectations.

---

# 10. Data Flow and Trust Boundaries

## 10.1 Data-flow diagram (level 0)

```mermaid
flowchart LR
    U["User"] -->|"Text / speech / message"| C["Channel Adapter"]
    C -->|"Normalized request"| P["MediMitra Backend"]
    P -->|"Query + allowed context"| A["AI Service"]
    A -->|"Response + safety status"| P
    P -->|"Permitted persistence"| D[("Database")]
    D -->|"Required session data"| P
    P -->|"Channel-ready response"| C
    C -->|"Display / voice / message"| U
```

## 10.2 Data-flow diagram (level 1)

```mermaid
flowchart TB
    U["User input"]
    CH["1. Channel Adapter"]
    VAL["2. Request Validation"]
    LANG["3. Language Handling"]
    ORCH["4. AI Orchestration"]
    SAFE["5. Safety Policy"]
    RESP["6. Response Formatting"]
    STORE[("D1: Approved application data")]
    EXT["External providers<br/>Telephony / STT / TTS / WhatsApp / AI"]

    U --> CH
    CH --> VAL
    VAL --> LANG
    LANG --> ORCH
    ORCH <--> EXT
    ORCH --> SAFE
    SAFE --> RESP
    VAL <--> STORE
    RESP --> CH
    CH --> U
```

## 10.3 Trust and privacy rules

- Treat all user input and external webhook payloads as untrusted.
- Validate webhook authenticity and request schemas according to provider requirements.
- Do not expose API keys or provider credentials to the browser.
- Keep authorization checks in the backend.
- Do not log full health conversations unless a specific approved need exists.
- Separate technical logs from user-facing conversation content.
- Never interpret an external service timeout as successful delivery or successful emergency escalation.

---

# 11. User Journeys

## 11.1 Patient using web chat

```mermaid
journey
    title Patient asks a question using the web interface
    section Start
      Open MediMitra AI: 5: Patient
      Select supported language: 4: Patient
    section Ask
      Enter healthcare question: 4: Patient
      Submit request: 5: Patient
    section Receive
      Read AI informational response: 4: Patient
      Follow professional-care guidance if needed: 3: Patient
```

## 11.2 Elderly user using phone call

```mermaid
journey
    title Elderly user accesses assistance by phone
    section Call
      Dial configured MediMitra number: 4: Caller
      Hear AI service disclosure: 4: Caller
    section Explain
      Speak in supported language: 4: Caller
      Repeat if speech is unclear: 3: Caller
    section Response
      Hear spoken informational response: 4: Caller
      Seek urgent/professional help when advised: 3: Caller
```

## 11.3 Caregiver using WhatsApp

```mermaid
journey
    title Caregiver requests information through WhatsApp
    section Message
      Open WhatsApp conversation: 5: Caregiver
      Send a text message: 5: Caregiver
    section Response
      Receive AI-assisted reply: 4: Caregiver
      Read safety limitations: 4: Caregiver
```

These journey diagrams represent intended flows, not user research findings or proof that the integrations are already live.

---

# 12. Use Cases

## UC-01 — Ask through web

**Actor:** Patient or caregiver  
**Precondition:** Web application is available.

1. User opens the interface.
2. User selects a supported language if offered.
3. User submits a healthcare-related question.
4. Backend validates and routes the request.
5. AI service generates an informational response with safety handling.
6. Backend returns the response.
7. Interface displays the response.

**Alternatives:** Invalid input, unsupported language, unavailable AI service, or potentially urgent concern.

## UC-02 — Ask through phone call

**Actor:** Caller  
**Precondition:** Telephony and required speech services are configured.

1. Caller dials the configured number.
2. System identifies itself as AI-assisted.
3. Caller describes the concern.
4. Speech is transcribed where STT is used.
5. Backend and AI process the request.
6. Response is spoken where TTS is enabled.

**Alternatives:** Speech not understood, unsupported language, call failure, or potentially urgent concern.

## UC-03 — Ask through WhatsApp

**Actor:** Patient or caregiver  
**Precondition:** Approved WhatsApp integration is configured.

1. User sends a supported message.
2. Integration forwards the event to the backend.
3. Backend validates and routes the request.
4. AI service generates an informational response.
5. Backend sends a reply through WhatsApp where permitted.

**Alternatives:** Unsupported message, provider failure, or potentially urgent concern.

## UC-04 — Potentially urgent concern

**Actor:** Patient or caregiver  
**Precondition:** User submits a concern.

1. System evaluates the input using the approved safety policy.
2. If potentially urgent indicators are detected, the system prioritizes urgent-care guidance.
3. System does not delay the guidance with non-essential questions.
4. System does not claim that emergency services were contacted.

**Limitation:** The system cannot guarantee identification of every emergency. Users must not rely on it to rule out emergencies.

---

# 13. External Interface Requirements

| Interface | Requirement |
|---|---|
| Web UI ↔ Backend | Validated request/response interface; exact API contract to be separately agreed |
| Backend ↔ AI | Agreed schema for input, language/context, response, and safety status |
| Backend ↔ Database | Backend-controlled data access and authorization |
| Telephony ↔ Backend | Call events and caller audio/text routed through configured provider |
| STT ↔ Voice workflow | Speech transcription where enabled |
| TTS ↔ Voice workflow | Spoken rendering where enabled |
| WhatsApp ↔ Backend | Authenticated webhook and outbound messaging interface |

Provider names, endpoint paths, credentials, and payload schemas are implementation decisions and must not be invented in project documentation.

---

# 14. Privacy, Security, and Healthcare Safety

## 14.1 Healthcare safety boundaries

The system must:
- State that its responses are informational.
- Not claim a confirmed diagnosis.
- Not prescribe medication or recommend dosage changes.
- Communicate uncertainty.
- Prioritize urgent-care guidance when a potentially urgent concern is identified.
- Avoid delaying urgent guidance.
- Not claim clinician review or emergency contact unless verified.

## 14.2 Privacy and security

- Minimize data collection.
- Define the purpose and retention period before storing conversation data.
- Restrict access to user information.
- Protect data in transit.
- Store secrets securely outside source control.
- Avoid unnecessary sensitive content in logs.
- Review privacy notices, consent, and applicable obligations before real-user deployment.

## 14.3 Voice-specific privacy decisions

**OPEN:** Whether calls are recorded, how consent is obtained, what is retained, who can access recordings/transcripts, and how deletion is handled.

---

# 15. Constraints, Assumptions, and Dependencies

## 15.1 Constraints

- Quality depends on selected AI and language services.
- Speech recognition may vary by language, dialect, accent, and background noise.
- Web and messaging channels require network connectivity.
- WhatsApp usage is subject to platform policies and account approval.
- Phone interaction depends on number provisioning and telephony provider availability.
- The system is not a certified medical device or clinical service by virtue of this specification.

## 15.2 Assumptions

- Users have access to at least one supported channel.
- Users are informed that the system is AI-assisted.
- The team will finalize initial languages and release scope.
- Demo data will be synthetic or appropriately authorized.
- Integrations may be staged; the team will clearly label simulated components during demonstrations.

## 15.3 Dependencies

- AI service/model.
- Backend hosting and database.
- Frontend hosting.
- Telephony provider and phone number.
- STT/TTS services where required.
- WhatsApp Business Platform or approved provider.
- Secure secrets and configuration management.

---

# 16. Acceptance Criteria

| ID | Acceptance criterion |
|---|---|
| AC-001 | User submits a web text query and receives a response when services are available. |
| AC-002 | User can select and use the languages approved for the initial release. |
| AC-003 | Supported test inputs receive responses in the selected language. |
| AC-004 | The system does not claim to provide a confirmed diagnosis. |
| AC-005 | The system does not autonomously prescribe medication or recommend dosage changes. |
| AC-006 | Approved urgent-concern test cases trigger the approved urgent-care guidance. |
| AC-007 | When configured, a caller can describe a concern and hear a response in a supported language. |
| AC-008 | When configured, an incoming WhatsApp message can be processed and a reply can be sent. |
| AC-009 | Invalid inputs and unavailable services produce clear failure behavior. |
| AC-010 | Secrets are not exposed in frontend bundles or committed to source control. |
| AC-011 | A user cannot access another user's private conversation. |
| AC-012 | The team can distinguish live, simulated, incomplete, and verified features during the demo. |

---

# 17. Risks and Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Incorrect AI output | Misunderstanding of health information | Safety prompts, evaluation tests, uncertainty, no diagnosis claims |
| Missed urgent concern | Delay in seeking care | Conservative urgent-care guidance; do not claim emergency detection is perfect |
| Poor regional-language accuracy | Miscommunication | Language-specific testing and repeat/rephrase fallback |
| Telephony/WhatsApp outage | Channel unavailable | Clear failure response; retain other channels where possible |
| Sensitive data exposure | Privacy harm | Minimize data, access controls, secure transport, safe logging |
| Scope creep | Incomplete delivery | Prioritize agreed core use cases and track optional features |
| Provider cost/limits | Service interruption | Check provider quotas, pricing, and limits before integration |

---

# 18. Antigravity / AI Coding-Agent Instructions

This section is normative for AI coding agents working in the MediMitra AI repository.

## 18.1 Source-of-truth hierarchy

When working on this project, follow this order:

1. This SRS for approved product intent and requirements.
2. `AGENTS.md` for repository-wide agent behavior and engineering rules.
3. Approved architecture and API contract documents.
4. Approved decision records in `docs/project-management/DECISIONS.md`.
5. Existing code and tests as evidence of current implementation.
6. A user/team instruction explicitly approving a change.

If two documents conflict, do not silently choose one. Report the conflict and ask the team to resolve it.

## 18.2 Anti-hallucination rules

Antigravity and all contributors MUST:

- Read this SRS before implementing a feature.
- Inspect the actual repository before claiming a file, module, endpoint, dependency, or feature exists.
- Never invent API routes, database tables, credentials, environment variables, integrations, test results, or completed functionality.
- Never treat a proposed, open, or out-of-scope feature as approved.
- Never infer that telephony, WhatsApp, STT, TTS, authentication, or human handoff is live merely because it appears in a diagram.
- Mark assumptions explicitly and ask for confirmation when an assumption changes product behavior.
- Preserve the healthcare safety boundaries in every channel.
- Never claim a diagnosis, clinician review, emergency dispatch, message delivery, or external action unless the system has verified evidence.
- Update documentation only when a change is actually implemented and verified.
- Report tests as `PASS`, `FAIL`, `NOT RUN`, or `BLOCKED`; do not fabricate results.
- Distinguish `PLANNED`, `IN PROGRESS`, `IMPLEMENTED`, and `VERIFIED`.

## 18.3 Requirement traceability

Every implemented feature should reference one or more requirement IDs (for example, `FR-026`, `NFR-006`, `AC-007`). If a feature has no corresponding requirement, ask whether it should be added to the SRS before implementing it.

## 18.4 Safe change workflow

```mermaid
flowchart TD
    A([Receive task]) --> B["Read relevant SRS requirements"]
    B --> C["Inspect repository and current implementation"]
    C --> D{"Requirement clear and approved?"}
    D -->|No| E["Document ambiguity and ask team"]
    E --> Z([Stop before speculative changes])
    D -->|Yes| F["Identify affected modules and interfaces"]
    F --> G["Propose minimal implementation plan"]
    G --> H["Implement within approved scope"]
    H --> I["Run relevant tests"]
    I --> J{"Tests and safety checks pass?"}
    J -->|No| K["Report failure/blocker; do not claim completion"]
    J -->|Yes| L["Update docs and traceability"]
    L --> M["Report files changed and evidence"]
    M --> Z([End])
```

## 18.5 Required implementation status vocabulary

| Status | Meaning |
|---|---|
| PLANNED | Requirement is documented but work has not started |
| IN_PROGRESS | Work has started but is incomplete |
| IMPLEMENTED | Code has been written; verification may still be pending |
| VERIFIED | Relevant tests or repeatable demonstration passed |
| BLOCKED | Work cannot proceed because a dependency or decision is missing |
| NOT_IN_SCOPE | The SRS explicitly excludes the capability |

---

# 19. Open Decisions Requiring Team Approval

1. Initial supported languages and dialects.
2. Authentication and account requirements.
3. Whether conversation history is stored.
4. Data retention and deletion rules.
5. Telephony provider, number, call routing, and charges.
6. Whether calls are recorded and consent/retention rules.
7. STT and TTS providers and supported languages.
8. WhatsApp Business integration provider and account readiness.
9. Whether human handoff is part of the initial release.
10. Exact urgent-concern policy and test cases.
11. Hosting, expected concurrency, performance, and availability targets.
12. Whether healthcare professionals have a defined feature in the initial release.
13. Privacy notice, consent, and security review.
14. Which features are live versus simulated in the hackathon demo.

---

# 20. Jury Demonstration Storyboard

The following is a suggested demonstration sequence, not a claim that all integrations are already implemented.

```mermaid
flowchart LR
    A["1. Explain the access problem"] --> B["2. Show web chat in a supported language"]
    B --> C["3. Demonstrate an informational AI response"]
    C --> D["4. Show phone-call flow or clearly labelled simulation"]
    D --> E["5. Show WhatsApp flow or clearly labelled simulation"]
    E --> F["6. Demonstrate urgent-care safety response"]
    F --> G["7. Explain boundaries, privacy, and future scope"]
```

**Jury presentation guidance:**
- Start with the user problem, not the technology stack.
- Demonstrate one complete working path end-to-end.
- Clearly label any mocked or simulated integration.
- Show regional-language behavior using a tested language.
- Show the AI safety boundary and urgent-care response.
- Do not claim clinical accuracy, emergency response, or real-world impact without evidence.

---

# 21. Traceability Matrix

| Objective | Requirements |
|---|---|
| Accessible web assistance | FR-001–FR-005; NFR-001–NFR-002 |
| Regional-language support | FR-006–FR-011; NFR-003 |
| AI informational assistance | FR-012–FR-019 |
| Urgent-concern safety | FR-020–FR-025; NFR-016 |
| Phone-call channel | FR-026–FR-033 |
| WhatsApp channel | FR-034–FR-039 |
| Backend and data coordination | FR-040–FR-047 |
| Session privacy and context | FR-048–FR-051; NFR-006–NFR-010 |
| Modular extensibility | NFR-012–NFR-014 |

---

# 22. Approval

This document is a draft baseline. The team must review the open decisions and approve the initial release scope before treating all requirements as final.

| Role | Owner | Approval |
|---|---|---|
| Project lead | To be assigned | Pending |
| Frontend | Javali | Pending |
| Backend + database | Naresh | Pending |
| AI | Donny | Pending |
| Voice + WhatsApp | Ruchitha | Pending |

---

**End of MediMitra AI SRS — Visual Edition**
