# Wielkiformat — WERSJA 2 procesu: sprzedaż przez stronę (mapa do weryfikacji)

> **Po co ten dokument?** To **druga wersja procesu** („to‑be") — jak firma mogłaby działać,
> gdy część sprzedaży przejmie **strona internetowa**. Wersja 1 („as‑is", dziś) jest w
> [proces-firmy.md](proces-firmy.md) — ten plik jej nie kasuje, tylko pokazuje usprawnienie.
>
> **Co się zmienia w skrócie:** klient nie dostaje już oferty mailem od Pani Małgosi —
> sam wchodzi na stronę, wybiera termin, wkłada nośniki do koszyka i wysyła **chęć rezerwacji**.
> Strona robi większość „papierkowej" roboty, a Pani Małgosia tylko **szybko weryfikuje i finalizuje**.
>
> 🟧 **Pomarańczowy = NOWE** — wszystko, co robi strona internetowa (to nowy element procesu).
> 🟥 **Czerwony = „❓ do weryfikacji z właścicielem"** — umowy i księgowość (jak w wersji 1).
>
> *Diagramy renderują się same w VSCode (wtyczka „Markdown Preview Mermaid Support") lub na GitHub.*

## Legenda kolorów

- 🟦 **Główna baza danych (Patryk)** — magazyn prawdy: nośniki, rezerwacje/terminy, klienci, zlecenia. **Administruje nią Patryk** i to on decyduje, jakie dane wystawi na zewnątrz.
- 🟧 **STRONA internetowa** — **NOWE**: wybór terminu, koszyk nośników, formularz chęci rezerwacji.
- 🩷 **Baza strony** — **NOWE**: nasza baza po stronie www. Ma **dwie role**: (1) **kopia/cache** danych nośników i terminów pobranych webserwisem z głównej bazy, (2) **magazyn leadów** (dane klientów z formularza). **Strona czyta z tej bazy, nie pyta Patryka na żywo.**
- 🟦 **System obsługi** — aplikacja, w której klika Pani Małgosia *(to **nie** to samo co baza)*.
- 🟪 **Pani Małgosia** — obsługa i handel; w wersji 2 ma **mniej klikania** (strona robi część za nią).
- 🟩 **Klient** — w wersji 2 **sam działa na stronie**, nie czeka na ofertę mailem.
- 🟥 **Umowy + Księgowość** — do weryfikacji z właścicielem (jak w wersji 1).

---

## 1. Mapa główna — kto jest kim i jak płyną dane

```mermaid
flowchart LR
    KL["🧑 KLIENT"]:::klient

    subgraph PATRYK["🛠️ Patryk — administrator głównej bazy"]
        BDP[("🗄️ GŁÓWNA BAZA DANYCH<br/>nośniki • rezerwacje/terminy<br/>klienci • zlecenia")]:::baza
    end

    subgraph ONLINE["🌐 STRONA — sprzedaż online (NOWE)"]
        direction TB
        BDS[("🩷 BAZA STRONY<br/>① kopia: nośniki, linki do zdjęć, terminy<br/>② leady: imię, telefon, mail, koszyk, termin")]:::bazastrony
        WWW["🟧 STRONA<br/>wybór terminu • koszyk nośników<br/>„wyślij chęć rezerwacji"]:::www
    end

    subgraph FIRMA["🏢 Wielkiformat — wewnątrz firmy"]
        direction TB
        MG["👩 PANI MAŁGOSIA<br/>weryfikacja i finalizacja"]:::malgosia
        SYS["🖥️ SYSTEM OBSŁUGI<br/>aplikacja Pani Małgosi"]:::system
    end

    UM["📄 UMOWY + KSIĘGOWOŚĆ<br/>❓ DO WERYFIKACJI z właścicielem"]:::verify

    %% --- PRZEPŁYW DANYCH: główna baza -> baza strony (webserwis), strona czyta z bazy strony ---
    BDP ==>|"① WEBSERWIS, w dół, tylko ODCZYT — IDĄ:<br/>dane billboardu (lokalizacja, opis, wymiary) + CENA +<br/>LINKI do zdjęć + terminy REZERWACJI/niedostępności.<br/>NIE IDĄ: dane klientów, kopie umów, FV, koszty wewnętrzne.<br/>aktualizacja: co zmianę / cyklicznie — do ustalenia z Patrykiem"| BDS
    BDS -->|"strona czyta z własnej bazy<br/>(szybko, działa też gdy webserwis padnie)"| WWW
    WWW -->|"② zapis leada: imię, telefon, mail, koszyk, termin"| BDS
    BDS -.->|"⑥ W GÓRĘ — OPCJONALNIE: odsył LEADÓW<br/>(dane klientów dopisują się do głównej bazy) +<br/>NOWE NOŚNIKI dodane u nas (konieczny odsył).<br/>NIE odsyłamy umów ani FV"| BDP

    %% --- obsługa klienta ---
    KL -->|"📞 dzwoni"| MG
    MG -->|"„proszę wejść na naszą stronę"| KL
    KL -->|"③ wybiera termin, koszyk, zostawia dane"| WWW
    WWW -->|"④ potwierdzenie: rezerwacja jest procesowana"| KL
    WWW -->|"⑤ mail: lista nośników do rezerwacji"| MG

    %% --- finalizacja w firmie ---
    MG -->|"obsługuje, klika"| SYS
    BDP -->|"dane do pracy"| SYS
    SYS -->|"zlecenie, rezerwacja"| BDP
    SYS -.->|"umowa, FV proforma ❓"| UM
    UM -.->|"umowa i FV do klienta ❓"| KL

    classDef baza fill:#dbeafe,stroke:#2563eb,stroke-width:2px,color:#1e3a8a;
    classDef system fill:#cffafe,stroke:#0891b2,stroke-width:2px,color:#155e75;
    classDef malgosia fill:#ede9fe,stroke:#7c3aed,stroke-width:2px,color:#5b21b6;
    classDef klient fill:#dcfce7,stroke:#16a34a,stroke-width:2px,color:#166534;
    classDef verify fill:#ffe4e6,stroke:#e11d48,stroke-width:2px,color:#9f1239;
    classDef www fill:#ffedd5,stroke:#f97316,stroke-width:3px,color:#9a3412;
    classDef bazastrony fill:#fce7f3,stroke:#db2777,stroke-width:2px,color:#9d174d;
```

**Jak czytać numerki ①–⑥:** ① Webserwis Patryka zasila **bazę strony** (dane nośników + linki do zdjęć
+ terminy) — a strona czyta już z własnej bazy. ②–⑤ Klient sam obsługuje się na stronie i równocześnie
powiadamiani są klient i Pani Małgosia. ⑥ (opcjonalnie) sam lead wraca do głównej bazy.
**Grube strzałki = przepływ danych między bazami i ze stroną.** Na strzałkach napisane, co idzie, a co NIE.

---

## 2. PRZEPŁYW DANYCH: baza Patryka ↔ baza strony ↔ świat (serce wersji 2)

Zasada: **główna baza zasila webserwisem naszą bazę strony, a strona czyta już z własnej bazy** —
nie pyta Patryka na żywo. Na strzałkach napisane wprost, co idzie, a co NIE idzie.

```mermaid
flowchart LR
    BDP[("🗄️ GŁÓWNA BAZA<br/>(Patryk)")]:::baza
    BDS[("🩷 BAZA STRONY<br/>kopia nośników + leady")]:::bazastrony
    WWW["🟧 STRONA"]:::www
    MG["👩 PANI MAŁGOSIA"]:::malgosia
    KL["🧑 KLIENT"]:::klient

    BDP ==>|"➊ WEBSERWIS, w DÓŁ, tylko ODCZYT — IDĄ:<br/>• dane billboardu (lokalizacja, opis, wymiary)<br/>• CENA nośnika (potrzebna, by klient mógł rezerwować)<br/>• LINKI do zdjęć<br/>• terminy REZERWACJI / niedostępności<br/>❌ NIE IDĄ: dane klientów, kopie umów, FV, koszty wewnętrzne<br/>aktualizacja: co zmianę / cyklicznie — DO USTALENIA Z PATRYKIEM"| BDS
    BDS ==>|"➋ strona CZYTA z własnej bazy (tylko odczyt)<br/>szybko + działa, gdy webserwis padnie"| WWW
    WWW ==>|"➌ ZAPIS leada do bazy strony:<br/>imię, telefon, mail, wybrane nośniki, termin"| BDS
    BDS -.->|"➍ W GÓRĘ — OPCJONALNIE: odsył samych LEADÓW<br/>(dane klientów dopisują się do głównej bazy)<br/>❌ NIE odsyłamy umów, FV ani niczego więcej<br/>→ Pani Małgosia ma wszystkich klientów w jednym miejscu"| BDP
    BDS -.->|"➍ᴮ W GÓRĘ — OPCJONALNIE: NOWE NOŚNIKI dodane u nas<br/>(nowe rekordy zakładane wprost w bazie strony)<br/>KONIECZNY odsył do bazy Patryka — inaczej rozjadą się rezerwacje"| BDP
    WWW -->|"➎ mail: lista nośników (chęć rezerwacji)"| MG
    WWW -->|"➏ potwierdzenie: rezerwacja procesowana"| KL

    classDef baza fill:#dbeafe,stroke:#2563eb,stroke-width:2px,color:#1e3a8a;
    classDef www fill:#ffedd5,stroke:#f97316,stroke-width:3px,color:#9a3412;
    classDef bazastrony fill:#fce7f3,stroke:#db2777,stroke-width:2px,color:#9d174d;
    classDef malgosia fill:#ede9fe,stroke:#7c3aed,stroke-width:2px,color:#5b21b6;
    classDef klient fill:#dcfce7,stroke:#16a34a,stroke-width:2px,color:#166534;
```

| # | Kierunek | Co płynie | Czego NIE wysyłamy | Kto decyduje | Status |
|---|---|---|---|---|---|
| ➊ | **Baza Patryka → Baza strony** (webserwis) | dane billboardu, **cena**, linki do zdjęć, terminy rezerwacji | dane klientów, umowy, FV, koszty wewnętrzne | **Patryk** — co i jak często wystawi | wymagane |
| ➋ | **Baza strony → Strona** | nośniki + cena + dostępność do wyświetlenia | — | my | wymagane (wewnętrzne) |
| ➌ | **Strona → Baza strony** | lead (dane klienta + koszyk + termin) | — | my | wymagane |
| ➍ | **Baza strony → Baza Patryka** | tylko leady (klienci) | umowy, FV, cokolwiek poza leadem | **Patryk** — czy przyjmie odsył | **OPCJONALNE** |
| ➍ᴮ | **Baza strony → Baza Patryka** | nowe nośniki dodane u nas (nowe rekordy) | — | **Patryk** — czy przyjmie odsył | **OPCJONALNE** — odsył konieczny, gdy zakładamy nośniki u nas |
| ➎ | **Strona → Pani Małgosia** | mail z listą nośników | — | my | wymagane |
| ➏ | **Strona → Klient** | potwierdzenie | — | my | wymagane |

> ⚠️ **Założenie do potwierdzenia z Patrykiem:** żeby strona pokazała *realną dostępność*, główna baza
> musi wystawiać webserwisem **terminy niedostępności** każdego nośnika. Jeśli część nośników to inni
> operatorzy i ich zajętości nie znamy — dla tych nośników zostaje model „zapytaj o dostępność".
> **Strona pokazuje stan z ostatniej synchronizacji** (nie sekunda w sekundę) — stąd szybka ręczna weryfikacja Pani Małgosi.

---

## 3. Proces krok po kroku (wersja 2)

```mermaid
flowchart TB
    A1["📞 Klient DZWONI do Pani Małgosi<br/>→ „proszę wejść na naszą stronę"]:::malgosia
    A2["🔎 Klient SAM ZNAJDUJE stronę internetową<br/>(np. z Google / reklamy) — bez telefonu"]:::klient
    B["🟧 Strona pokazuje nośniki + terminy z BAZY STRONY<br/>(baza strony zasilana webserwisem z głównej bazy Patryka:<br/>dane billboardu, linki do zdjęć, terminy — co zmianę / cyklicznie)"]:::www
    C["📅 Klient wybiera TERMIN wynajmu"]:::klient
    D["🟧 Strona pokazuje TYLKO nośniki dostępne w tym terminie"]:::www
    E["🛒 Klient dodaje nośniki do koszyka"]:::klient
    F["✍️ Klient podaje imię, telefon, e‑mail"]:::klient
    G["🔘 Klient klika „WYŚLIJ CHĘĆ REZERWACJI"]:::klient

    subgraph ROWN["⚡ Dzieje się RÓWNOCZEŚNIE"]
        direction TB
        H1["✉️ Pani Małgosia dostaje mail z listą nośników<br/>(wie, że są dostępne)"]:::malgosia
        H2["✅ Klient dostaje potwierdzenie: rezerwacja jest procesowana"]:::klient
        H3["🩷 Dane klienta zapisują się w bazie strony"]:::bazastrony
        H4["↩️ OPCJONALNIE: auto‑odsył do głównej bazy<br/>(klient sam się dodaje)"]:::bazastrony
    end

    I["👀 Pani Małgosia: szybka weryfikacja i tworzenie zlecenia w systemie"]:::malgosia
    KON["⛔ Dalej reszta zautomatyzowana po staremu"]:::poza

    A1 --> B
    A2 --> B
    B --> C --> D --> E --> F --> G --> ROWN --> I --> KON

    classDef malgosia fill:#ede9fe,stroke:#7c3aed,stroke-width:2px,color:#5b21b6;
    classDef klient fill:#dcfce7,stroke:#16a34a,stroke-width:2px,color:#166534;
    classDef verify fill:#ffe4e6,stroke:#e11d48,stroke-width:2px,color:#9f1239;
    classDef www fill:#ffedd5,stroke:#f97316,stroke-width:3px,color:#9a3412;
    classDef bazastrony fill:#fce7f3,stroke:#db2777,stroke-width:2px,color:#9d174d;
    classDef poza fill:#f1f5f9,stroke:#94a3b8,stroke-width:1px,color:#475569,stroke-dasharray:5 5;
```

**Dwa wejścia do procesu:** klient albo **dzwoni** do Pani Małgosi (która kieruje go na stronę), albo
**sam trafia na stronę** (np. z Google/reklamy) — oba prowadzą do tego samego kroku B.
**Sedno usprawnienia:** kroki B→G robi klient sam na stronie (kiedyś to była praca Pani Małgosi
z ofertą mailem). Pani Małgosia wchodzi dopiero w kroku I — **szybka weryfikacja i utworzenie zlecenia**,
a **dalej reszta leci zautomatyzowana po staremu** jak w wersji 1.

---

## 4. Co trzyma która baza (są dwie!)

Dwa magazyny danych i to, co między nimi płynie. **Zawartość każdej bazy wypisana jest w jej boxie**,
a strzałki opisują transfery. Baza Patryka trzyma to samo, co w wersji 1 (patrz [proces-firmy.md](proces-firmy.md)) —
przy każdej pozycji zaznaczone, czy schodzi do naszej kopii, czy **❌ zostaje u Patryka**.

```mermaid
flowchart LR
    BDP[("🗄️ GŁÓWNA BAZA — PATRYK<br/>━━━━━━━━━━━━<br/>📍 NOŚNIKI: lokalizacja, opis, wymiary, klasa, zdjęcia ✅<br/>💰 KOSZT/CENA nośnika ✅<br/>📅 REZERWACJE/TERMINY: zajętość i dostępność ✅<br/>🧑 KLIENCI: komplet danych do umów i FV ❌<br/>🧾 ZLECENIA ❌<br/>📄 UMOWY / FV PROFORMA ❌❓")]:::baza

    BDS[("🩷 BAZA STRONY — NASZA KOPIA<br/>━━━━━━━━━━━━<br/>📋 KOPIA NOŚNIKÓW: dane billboardu, cena, LINKI do zdjęć, terminy<br/>(z webserwisu, tylko odczyt)<br/>🆕 OPC. NOWE NOŚNIKI dodane u nas (rekordy) → odsył w górę<br/>📥 LEADY: imię, telefon, mail, koszyk, termin")]:::bazastrony

    BDP ==>|"➊ WEBSERWIS, w dół, tylko ODCZYT<br/>schodzą: dane billboardu + cena + linki do zdjęć + terminy ✅<br/>❌ NIE schodzą: klienci, zlecenia, umowy, FV"| BDS
    BDS -.->|"➍ OPCJONALNIE, w górę: odsył LEADÓW<br/>+ NOWYCH NOŚNIKÓW dodanych u nas<br/>❌ nic poza tym"| BDP

    classDef baza fill:#dbeafe,stroke:#2563eb,stroke-width:2px,color:#1e3a8a;
    classDef bazastrony fill:#fce7f3,stroke:#db2777,stroke-width:2px,color:#9d174d;
```

**Baza Patryka (wg starego schematu) trzyma wszystko:** nośniki (z kosztem/ceną), rezerwacje/terminy,
pełne dane klientów, zlecenia oraz umowy/FV ❓. **Do naszej kopii schodzą:** dane billboardu, **cena**
(potrzebna, żeby klient mógł rezerwować), linki do zdjęć i terminy ✅. **Reszta zostaje u Patryka** (❌):
dane klientów, zlecenia, umowy i faktury. W górę (krok ➍, opcjonalnie) wraca **lead** oraz — jeśli włączymy
ten wariant — **nowe nośniki dodane bezpośrednio u nas**.

> 🆕 **Wariant opcjonalny — dodawanie nośników u nas:** zamiast czekać, aż Patryk wprowadzi nowy nośnik,
> możemy zakładać **nowe rekordy nośników wprost w bazie strony**. Warunek: **konieczny odsył tych rekordów
> w górę do bazy Patryka** (żeby główna baza pozostała magazynem prawdy i nie rozjechały się rezerwacje).
> Bez tego odsyłu nowy nośnik istniałby tylko u nas — do ustalenia z Patrykiem.

---

## 5. Kto ma jakie dane

| Kto / co | Jakie dane ma | Skąd je dostaje | Co wysyła dalej |
|---|---|---|---|
| 🟦 **Główna baza (Patryk)** | nośniki, rezerwacje/terminy, klienci, zlecenia, umowy/FV ❓ | zapisy Pani Małgosi w systemie + (opc.) leady z bazy strony | przez webserwis: nośniki, linki do zdjęć, terminy → do bazy strony; dane → do systemu |
| 🟧 **Strona** | nośniki + dostępność do wyświetlenia | **czyta z bazy strony** (nie pyta Patryka na żywo) | mail do Pani Małgosi, potwierdzenie do klienta, lead do bazy strony |
| 🩷 **Baza strony** | kopia nośników/linków/terminów **+** leady (dane klientów) | webserwis z głównej bazy (kopia) + formularz na stronie (leady) | dane do strony; (opc.) **same leady** do głównej bazy |
| 🟦 **System obsługi** | to, co w głównej bazie + ekrany do pracy | z głównej bazy | zapisuje z powrotem do głównej bazy |
| 🟪 **Pani Małgosia** | maile o chęci rezerwacji, stan zamówień | ze strony (mail) i z systemu | weryfikacja, zlecenie, umowa, FV, przypomnienia |
| 🟩 **Klient** | dostępne nośniki, potwierdzenie, umowę, FV | ze strony i od Pani Małgosi | termin, koszyk, dane, podpisana umowa, pliki |
| 🟥 **Umowy + Księgowość** ❓ | umowy, faktury | ❓ do weryfikacji z właścicielem | ❓ do weryfikacji z właścicielem |

---

## ❓ Do ustalenia (głównie z Patrykiem — administratorem bazy)

1. **Co webserwis wystawi do bazy strony?** Minimum: dane nośnika + **linki do zdjęć** + **terminy niedostępności**. Bez terminów strona nie pokaże dostępności. (Wrażliwe dane — klienci, umowy, FV, koszty — nie schodzą.)
2. **Jak często odświeżać kopię?** Co każdą zmianę (od razu) czy cyklicznie (np. co X minut/godzin) — zależy od Patryka.
3. **Czy włączamy odsył leadów do głównej bazy (krok ➍)?** Element **opcjonalny** — daje Pani Małgosi wszystkich klientów w jednym miejscu, ale wymaga, by główna baza przyjmowała dopisywanie. Odsyłamy wtedy **tylko leady**, nic więcej.
4. **Czy zakładamy nowe nośniki bezpośrednio u nas (krok ➍ᴮ)?** Wariant **opcjonalny** — nowe rekordy nośników powstają wprost w bazie strony, ale wtedy **konieczny jest odsył tych rekordów do bazy Patryka**, żeby główna baza pozostała magazynem prawdy i nie rozjechały się rezerwacje.
5. **Nośniki innych operatorów** — jeśli ich zajętości nie znamy, dla nich zostaje „zapytaj o dostępność" zamiast twardej rezerwacji.
6. Pytania z wersji 1 nadal otwarte: gdzie powstają **umowy/FV proforma** i czym jest **księgowość**.

*To jest wariant „to‑be". Gdy ustalimy z Patrykiem zakres danych, można doprecyzować, co realnie wchodzi w pierwszym wdrożeniu.*
