# Tether - Ancora Digitală

Un mockup minimal Next.js pentru aplicația Tether - platformă de inteligență documentară.

## 🎯 Despre Tether

**Misiune:** Digitize, catalog, analyze and debate.

**Viziune:** Să fim ancora digitală a fiecărui birou de profesioniști, oferind certitudinea că trecutul este perfect conservat și viitorul este perfect conectat.

**Slogane:**

- High-level: Tether: Securely tethering the past to the digital future.
- Functional: Smart archives. Simple workflows.
- Emotional: Your documents no longer just papers, they become conversations.

## 🚀 Tehnologii

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **React 19**

## 📁 Structura Proiectului

```
tether/
├── app/
│   ├── layout.tsx          # Layout principal cu sidebar
│   ├── page.tsx            # Dashboard principal
│   ├── preluare/           # THE INTAKE - Preluare documente
│   ├── arhiva/             # THE ARCHIVE - Arhiva documentelor
│   ├── calendar/           # THE SCHEDULE - Calendar evenimente
│   ├── conversatii/        # THE DEBATES - Conversații
│   └── globals.css         # Stiluri globale Tether
├── components/
│   └── Sidebar.tsx         # Meniu lateral navigare
└── README.md
```

## 🎨 The Tether Path - Cele 3 Faze

### 1. THE INTAKE (Poarta de Intrare)

- Scanare asistată de AI
- Conectori automați (ANAF, Portal Instanțe)
- Extracție automată de date (OCR & AI)
- Confirmare inteligentă cu "Smart Tags"
- Ancorare termene în calendar

**Pagină:** `/preluare`

### 2. THE ARCHIVE (Arhiva Inteligentă)

- Catalogare automată 80%
- Navigare prin "ancore" (nu foldere!)
- Căutare semantică în limbaj natural
- Bibliorafturi digitale (metafora fizică)
- Smart Stacking (Acțiune, Discuție, Referință)
- Cross-Tethering (relații între documente)
- Split View: Document + Debate Panel

**Pagină:** `/arhiva`

### 3. THE DEBATE (Conversația)

- **User2Doc:** Întreabă documentul (AI răspunde cu surse)
- **User2User:** Comentarii pe paragrafe specifice
- **User2Group:** Chat general pentru dosar
- Audit Trail complet
- Conversații ancorate permanent

**Pagină:** `/conversatii`

## 🗓️ THE SCHEDULE (Calendarul)

- Evenimente "ancorate" de documente
- Integrare Google Calendar / Outlook / Apple Calendar
- Deep Links către documente
- Detectare automată termene

**Pagină:** `/calendar`

## 🏃 Cum să Rulezi

### Instalare dependențe:

```bash
npm install
```

### Rulare în modul development:

```bash
npm run dev
```

Deschide [http://localhost:3000](http://localhost:3000) în browser.

### Build pentru producție:

```bash
npm run build
npm start
```

## 🎨 Paletă de Culori Brand

- **Primary (Ancora):** Emerald-500 (#10B981) / Teal-600 (#0D9488)
- **Dark:** Slate-900 (#0F172A)
- **Light:** Gray-50 (#F9FAFB)
- **Accent Colors:**
  - Urgent: Red-500
  - Warning: Orange-400
  - Info: Blue-400
  - Success: Green-500

## 📋 Funcționalități Mockup

✅ **Dashboard Principal**

- În Atenția Ta (documente noi)
- Termene Apropiate
- Activitate Recentă
- Quick Stats
- The Tether Path overview

✅ **Preluare (Intake)**

- Zonă upload drag & drop
- Procesare automată demo
- Smart Tag confirmation
- Conectori automați (ANAF, Instanțe)
- Ultimele preluări

✅ **Arhiva (Archive)**

- Căutare semantică
- Filtre prin ancore (Entitate, Timp, Tip, Stare)
- Smart Stacking (3 categorii)
- Bibliorafturi digitale
- Tabel documente cu ancore colorate
- Split View: Document + Debate sidebar

✅ **Calendar**

- Calendar lunar interactiv
- Evenimente ancorate cu deep links
- Integrări externe (Google/Outlook/Apple)
- Legendă color-coded

✅ **Conversații (Debates)**

- Inbox centralizat
- Filtre (Toate, Necitite, Mențiuni, Rezolvate)
- User2Doc (AI chat)
- User2User (comentarii echipă)
- Team members sidebar
- Tipuri de conversații explicate

## 📊 User Flow Ideas & Workflows

### Flow 1: Documentul Nou (New Document Intake)
1. User incarcă document (scan/PDF/email)
2. AI extrage automat: data, de la, catre, cuvinte cheie
3. Sistema sugereaza: entitate (client/furnizor), tip (factura/contract), deadline
4. User confirma/editeaza cu Smart Tags (drag & drop)
5. Document: catalogat, indexed, adaugat la calendar (daca are deadline)
6. Notificare echipa: "Document nou in dosarul X"

### Flow 2: Cautare & Recuperare (Search & Retrieve)
1. User: "Gaseste toate facturile de la Furnizor X din 2024"
2. Semantica search: proceseaza in limbaj natural
3. Rezultate: sortate dupa relevanța, cu preview
4. Split view: document + versiuni anterioare
5. User: poate compara versiuni, cita paragrafe, export

### Flow 3: Colaborare pe Dosar (Case Collaboration)
1. User1 incarca document → automapped la dosar existenta
2. Notificare User2 & User3
3. User2: adauga comentariu pe paragraful 3
4. AI rezuma: "3 comentarii nereglementate"
5. User3: raspunde, stabileste status (closed/pending)
6. Audit trail complet: cine, ce, cand, de ce

### Flow 4: Deadline Management & Escalation
1. Calendar: detecta automat "30 de zile pana la deadline"
2. Notificari progresive: 30 zile, 14 zile, 7 zile, 1 zi, overdue
3. User1 poate delega: "Rezolva tu pana maine"
4. Assignee: primeste notificare, poate marca "In Progress"
5. Manager dashboard: "4 documente overdue"

### Flow 5: Batch Processing (Loturi de Documente)
1. User: "Upload 50 facturi zip"
2. Sistema: proceseaza in paralel, extrage date la fiecare
3. Progress bar: "45/50 gata"
4. Rezultate: tabel cu documente, erori, validari
5. User: bulk edit tags, move to folder, set deadlines

## 🔄 Document Processing Pipeline

### Phase 1: Ingestion & Normalization
- **Input formats:** PDF, JPG, PNG, TIFF, DOCX, images
- **File processing:**
  - Auto-rotate (detect skew)
  - De-noise + enhance contrast
  - Compression for storage
- **Metadata extraction:** filesize, date created, author, source

### Phase 2: OCR & Text Extraction
- **Engine:** Tesseract + Cloud Vision API fallback
- **Language detection:** auto-detect ro/en/fr/de
- **Output:** full text + confidence score per page
- **Handling:** blurry text, handwriting, complex layouts

### Phase 3: AI-Powered Information Extraction
- **Named Entity Recognition (NER):**
  - Persoane fizice (CNP pattern)
  - Companii (CUI pattern)
  - Locații
  - Numere de contract/factura
  - Sume monetare (RON, EUR, USD)
  
- **Document Classification:**
  - Tip: factura, contract, nota, memoriu, cerere, raspuns
  - Categorie: achizitii, HR, contabil, legal, operational
  - Urgenta: urgent, normal, low priority
  
- **Date & Deadline Detection:**
  - Data emiterii
  - Data scadentei
  - Date limita (de la email subject: "pana maine", "until Friday")
  - Recursive detection: "30 zile de la primire"

### Phase 4: Intelligent Tagging & Anchoring
- **Smart Tags** (suggested, user confirms):
  - Entitate (client/furnizor/persoana)
  - Proiect/Dosar
  - Prioritate
  - Status
  - Custom tags
  
- **Anchoring** (linking to related):
  - Versiuni anterioare (detect duplicates)
  - Documente conexe
  - Persoane/companii mentionate
  - Termene din calendar

### Phase 5: Indexing & Storage
- **Full-text index:** pentru search instant
- **Vector embeddings:** pentru semantica search (similarity matching)
- **Metadata store:** structured fields
- **Version control:** save all historical versions
- **Storage:** S3/Azure blob + local DB references

### Phase 6: Quality Assurance
- **Validation checks:**
  - All required fields extracted
  - Dates in valid format
  - CNP/CUI format validation
  - Amount parsing (no negative invoices)
  
- **Confidence scoring:**
  - High: >95% confidence
  - Medium: 85-95%
  - Low: <85% (requires manual review)
  
- **Human review queue:** for low confidence items

## 🎯 Advanced Functionality Ideas

### 1. Document Comparison & Diff Viewer
- Side-by-side comparison of versions
- Highlight added/removed/modified text
- Track changes with attribution (User + date)
- Useful for: contract iterations, invoice corrections

### 2. Smart Clustering (Auto-Grouping)
- Algorithm: group similar documents by content
- "You have 23 invoices from Supplier X in this period"
- "These 5 contracts are nearly identical - review?"
- Helps find: duplicates, incomplete sets, outliers

### 3. Recommendation Engine
- "Based on this contract, you should also have..."
- "This invoice is missing matching PO"
- "Similar documents required: delivery note, proof of payment"
- Reduces missing document risks

### 4. Audit Trail & Compliance Logging
- Every action logged: view, edit, delete, share, export
- Timestamps + user attribution
- Immutable records (WORM - Write Once Read Many)
- Export for compliance: GDPR, archival requirements, legal holds

### 5. Bulk Operations & Templates
- Batch tag application
- Mass update status/priority
- Create document sets from templates
- "New Client Onboarding" = predefined document checklist

### 6. Analytics & Insights Dashboard
- Metrics:
  - Average document processing time
  - Most common document types
  - Overdue documents by category
  - Team productivity (documents processed)
  - Deadline accuracy (on-time vs late)
  
- Charts:
  - Timeline of document intake
  - Document volume by type
  - Team workload distribution
  - Time-to-resolve metrics

### 7. Email Integration & Auto-Capture
- Forward emails to: documents@tether.company
- Auto-extract attachment + email body as notes
- Sender added as "From" entity
- Subject line parsed for date/deadline clues
- Full email preserved as reference

### 8. Webhook & API Integration
- Trigger webhooks on document events:
  - Document uploaded
  - Deadline approaching
  - Review completed
  - Status changed
  
- Use cases:
  - Send to Zapier for automation
  - Trigger Slack notifications
  - Update external systems (ERP, CRM)
  - Create Jira tickets automatically

### 9. Role-Based Access Control (RBAC)
- **Admin:** create users, manage integrations, view all
- **Manager:** view team, assign tasks, export reports
- **User:** view own + shared documents, comment
- **Viewer:** read-only access to specific folders
- Granular: per-document access control

### 10. Notification Center & Preferences
- Notification types:
  - Document added to shared folder
  - You were mentioned in comment
  - Deadline approaching (customizable days)
  - Task assigned to you
  - Team activity summary
  
- Channels: in-app, email, Slack, Teams
- User preference: frequency (instant/daily digest/weekly)

### 11. Version Control & Document Lineage
- Track full history of document changes
- Branching: for contracts with amendments
- Merge conflicts: when different versions exist
- Rollback capability: revert to previous version
- Citation: "As per version 2.3 signed 2026-01-15"

### 12. Time-Series Analysis & Trending
- Identify patterns: "You always miss deadlines in Q4"
- Forecast: "Based on current rate, you'll have 150 documents next month"
- Anomaly detection: "Unusual spike in urgent documents"
- Performance tracking: "Team improved processing speed by 23%"

## 📋 Document Processing Use Cases

### Legal Practice
- Contract management with amendment tracking
- Client documents organized by case
- Auto-extract parties, dates, obligations
- Deadline alerts for filing, renewals, court dates

### Accounting/Finance
- Invoice matching (invoice → PO → receipt)
- Expense categorization and coding
- Financial reporting: auto-aggregate by category/period
- Tax document preparation and archival

### HR Department
- Employee file management
- Benefits documentation
- Onboarding checklists (documents to collect)
- Compliance: certifications, training records, permits

### Medical/Healthcare
- Patient record management
- Insurance documentation
- Prescription/lab result tracking
- Compliance with healthcare archival laws

### Real Estate
- Property deed management
- Lease agreement tracking
- Tenant communication archive
- Inspection reports and maintenance logs

## 🎯 Note despre Implementare

Acest este un **mockup vizual nefuncțional** creat pentru a demonstra:

1. **Interfața și fluxul** aplicației Tether
2. **Ordinea elementelor** în fiecare pagină
3. **Structura de navigare** simplă (4 butoane mari)
4. **Conceptele cheie:** Ancore, Tethering, The Debate, Smart Connectors
5. **Fluxuri de utilizator** complexe și procese de prelucrare a documentelor
6. **Funcționalități avansate** pentru colaborare și automatizare

Nu sunt implementate:

- Funcționalități backend
- Autentificare
- API-uri reale
- Baza de date
- Upload real de fișiere
- OCR/AI processing
- Integrări reale cu portaluri
- Notification system
- WebSocket pentru real-time updates

## 🔮 Viitoare Dezvoltări

Pentru a transforma acest mockup într-o aplicație funcțională:

1. Backend cu Node.js / Python
2. Bază de date (PostgreSQL / MongoDB)
3. OCR cu Tesseract / Cloud Vision API
4. AI/LLM pentru extracție date (GPT-4, Claude)
5. Integrări API cu ANAF, e-Justice
6. Sistem de autentificare
7. Storage documente (AWS S3, Azure Blob)
8. WebSocket pentru chat real-time
9. Calendar sync (Google Calendar API, Microsoft Graph)

## 📄 Licență

Concept și design: Tether © 2026

---

**Tether: Securely tethering the past to the digital future.**
