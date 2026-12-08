---
name: rfq-deployment-plan
description: Planned next deployment — live billboard_data feed + carrier "cart" + RFQ inquiry form
metadata:
  type: project
---

Kamil (właściciel/decydent wielkiformat.pl) planuje kolejne wdrożenie (omawiane 2026-06-07):

1. **Dane na żywo** — zamiast statycznego `data/billboard_data_full.xml` pobierać z webserwisu `http://billboard.wielkiformat.pl/billboard_data` (ten sam format `<row .../>`, parser już istnieje w `data.ts`). Potrzebny cache + fallback gdy feed padnie.
2. **Koszyk nośników** — multi-select na mapie/liście ("dodaj do koszyka").
3. **Formularz RFQ** — imię + telefon/e-mail (wymagane), opis + orientacyjny termin (opcjonalne) → mail z listą wybranych nośników. Reuse infrastruktury z `/api/contact`.

**Kluczowy constraint:** część nośników w bazie to inni operatorzy/agencje, nie tylko własne. Dlatego **nie da się pokazać realnej dostępności** → model RFQ (zapytanie o wycenę/dostępność), NIE rezerwacje/booking na żywo. Feed i tak nie ma pola dostępności.

**Wycena (przedstawiona):** Lite 5–8k / Standard (rekomendowany) 12–18k / Premium 25–45k zł netto u freelancera śr. klasy. Rekomendacja: Wariant 2. Otwarte pytania do Kamila: jak często zmienia się feed; czy leady tylko mailem czy też arkusz/CRM.

Powiązane: [[carrier-traffic-files]]
