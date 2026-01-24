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

## 🎯 Note despre Implementare

Acest este un **mockup vizual nefuncțional** creat pentru a demonstra:

1. **Interfața și fluxul** aplicației Tether
2. **Ordinea elementelor** în fiecare pagină
3. **Structura de navigare** simplă (4 butoane mari)
4. **Conceptele cheie:** Ancore, Tethering, The Debate, Smart Connectors

Nu sunt implementate:

- Funcționalități backend
- Autentificare
- API-uri reale
- Baza de date
- Upload real de fișiere
- OCR/AI processing
- Integrări reale cu portaluri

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
