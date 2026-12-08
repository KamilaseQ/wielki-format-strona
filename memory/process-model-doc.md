---
name: process-model-doc
description: As-is model procesu handlowego + obiegu danych firmy — gdzie żyje i jak go modelować
metadata:
  type: project
---

Model „as-is" procesu handlowego i przepływu danych Wielkiformat żyje w `docs/proces-firmy.md`
(diagramy Mermaid, po polsku). Robiony dla WŁAŚCICIELA do weryfikacji „czy się dobrze rozumiemy",
ma być nietechniczny i kolorowy. Ustalone konwencje (2026-06-16):

- **System ≠ baza danych** — osobne węzły. Baza = magazyn danych; system = aplikacja, w której klika
  Pani Małgosia. Strzałki wychodzące z bazy pokazują, dokąd płyną dane.
- **Wszystko „w systemie" robi Pani Małgosia** (to ona klika) — akcje przypisane do niej.
- **Zakres kończy się na podpisaniu/wprowadzeniu umowy.** Druk, montaż, realizacja po podpisaniu —
  celowo POZA zakresem (bez klas drukarnia/montażysta).
- **Umowy + księgowość = kolor czerwony „❓ do weryfikacji z właścicielem"** (księgowość prawdopodobnie
  całkowicie zewnętrzna; system jej nie ma).
- **Strona wielkiformat.pl poza obiegiem operacyjnym** (nic przez nią nie przechodzi) — szara/przerywana.
- Bez nazw webserwisów/tabel (właściciel ich nie zna, niepotrzebne); bez etykiet ręczne/półautomat.

Otwarte do potwierdzenia: czy umowy/FV proforma powstają w systemie czy poza; czym jest księgowość;
jak klient odsyła pliki graficzne.

Wariant „to-be" (2026-06-16) żyje w `docs/proces-firmy-v2.md` — sprzedaż przez stronę: klient sam
wybiera termin + koszyk + dane na stronie, klika „wyślij chęć rezerwacji"; równocześnie mail do Pani
Małgosi, potwierdzenie do klienta, zapis leada w bazie strony, OPCJONALNY auto-odsył klientów do
głównej bazy. Dwie bazy: główna (Patryk) + baza strony (leady). Nowy kolor: 🟧 pomarańczowy = strona
(NOWE), 🩷 różowy = baza strony. Kluczowa zależność: Patryk musi wystawić terminy NIEDOSTĘPNOŚCI,
inaczej strona nie pokaże dostępności (spójne z [[rfq-deployment-plan]] — operatorzy zewnętrzni).

Powiązane: [[rfq-deployment-plan]], [[carrier-traffic-files]]
