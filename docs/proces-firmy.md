# Wielkiformat — jak płyną dane i jak wygląda proces (mapa do weryfikacji)

> **Po co ten dokument?** Żebyśmy sprawdzili, czy tak samo rozumiemy, jak działa firma —
> proces handlowy i obieg danych (kto ma jakie dane, skąd je bierze, gdzie wysyła).
> To podkładka pod pracę handlową i pod wymyślanie nowych usprawnień.
> **To nie jest dokument techniczny** — wszystko opisane po ludzku.
>
> 🟥 **Czerwony = „❓ do weryfikacji z właścicielem"** — wszystko, co dotyczy **umów i księgowości**.
>
> *Diagramy renderują się same w VSCode (wtyczka „Markdown Preview Mermaid Support") lub na GitHub.*

## Legenda kolorów

- 🟦 **Baza danych** — magazyn wszystkich danych (nośniki, rezerwacje, klienci, koszty, zdjęcia, opisy)
- 🟦 **System obsługi** — aplikacja, w której klika Pani Małgosia *(to **nie** to samo co baza danych)*
- 🟪 **Pani Małgosia** — obsługa i handel; **wszystko „w systemie" robi ona** (klika na komputerze)
- 🟩 **Klient**
- 🟥 **Umowy + Księgowość** — do weryfikacji z właścicielem (księgowość prawdopodobnie zewnętrzna)
- ⬜ **Strona www** — dziś poza obiegiem (marketing); sprzedaż przez stronę dopiero w planach

---

## 1. Mapa główna — kto jest kim i jak płyną dane

```mermaid
flowchart LR
    KL["🧑 KLIENT"]:::klient

    subgraph FIRMA["🏢 Wielkiformat — wewnątrz firmy"]
        direction LR
        MG["👩 PANI MAŁGOSIA<br/>obsługa i handel<br/>(pracuje w systemie)"]:::malgosia
        SYS["🖥️ SYSTEM OBSŁUGI<br/>aplikacja, w której<br/>klika Pani Małgosia"]:::system
        BD[("🗄️ BAZA DANYCH<br/>nośniki • rezerwacje • klienci<br/>koszty • zdjęcia • opisy")]:::baza
    end

    UM["📄 UMOWY + KSIĘGOWOŚĆ<br/>❓ DO WERYFIKACJI z właścicielem<br/>księgowość prawdopodobnie zewnętrzna"]:::verify
    WWW["🌐 strona wielkiformat.pl<br/>dziś poza obiegiem — marketing<br/>sprzedaż przez stronę: planowana"]:::www

    MG -->|"obsługuje, klika"| SYS
    BD -->|"dane nośników, dostępność, klienci"| SYS
    SYS -->|"nowe nośniki, rezerwacje, zlecenia"| BD

    KL -->|"telefon / e-mail: zapytanie"| MG
    MG -->|"oferta e-mail: dostępne nośniki"| KL
    KL -->|"decyzja, podpisana umowa, pliki"| MG

    SYS -.->|"umowa, FV proforma ❓"| UM
    UM -.->|"umowa i FV do klienta ❓"| KL
    BD -.->|"dane nośników: mapa, galeria"| WWW

    classDef baza fill:#dbeafe,stroke:#2563eb,stroke-width:2px,color:#1e3a8a;
    classDef system fill:#cffafe,stroke:#0891b2,stroke-width:2px,color:#155e75;
    classDef malgosia fill:#ede9fe,stroke:#7c3aed,stroke-width:2px,color:#5b21b6;
    classDef klient fill:#dcfce7,stroke:#16a34a,stroke-width:2px,color:#166534;
    classDef verify fill:#ffe4e6,stroke:#e11d48,stroke-width:2px,color:#9f1239;
    classDef www fill:#f1f5f9,stroke:#94a3b8,stroke-width:1px,color:#475569,stroke-dasharray:5 5;
```

**Jak czytać:** baza danych to magazyn — **strzałki z niej** pokazują, dokąd dane trafiają (do systemu,
na stronę). System to osobne narzędzie, w którym pracuje Pani Małgosia. Strona stoi „z boku" —
dziś nie przechodzi przez nią żadna sprzedaż.

---

## 2. Co trzyma baza danych (po ludzku)

```mermaid
flowchart LR
    BD[("🗄️ BAZA DANYCH")]:::baza
    N["📍 NOŚNIKI<br/>lokalizacja, zdjęcie, opis,<br/>wymiary, klasa, koszt"]:::baza
    R["📅 REZERWACJE<br/>który nośnik, termin, dla kogo<br/>= zajętość / dostępność"]:::baza
    K["🧑 KLIENCI<br/>dane do oferty, umowy, FV"]:::baza
    Z["🧾 ZLECENIA<br/>powstają przy zamówieniu"]:::baza
    UF["📄 UMOWY / FV PROFORMA<br/>❓ czy w systemie, czy poza nim"]:::verify

    BD --> N
    BD --> R
    BD --> K
    BD --> Z
    BD -.-> UF

    classDef baza fill:#dbeafe,stroke:#2563eb,stroke-width:2px,color:#1e3a8a;
    classDef verify fill:#ffe4e6,stroke:#e11d48,stroke-width:2px,color:#9f1239;
```

---

## 3. Proces krok po kroku (dokładnie tak, jak go opisałeś)

```mermaid
flowchart TB
    subgraph UTRZ["🔧 Na bieżąco — utrzymanie bazy"]
        S0["🆕 Nowy nośnik → Pani Małgosia dodaje w systemie → trafia do bazy danych"]:::malgosia
    end

    subgraph PROC["📋 Obsługa zapytania → umowa"]
        direction TB
        S1["📞 Klient dzwoni lub pyta o billboard"]:::klient
        S2["✉️ Pani Małgosia: przegląda DOSTĘPNE nośniki w systemie<br/>i wysyła ofertę e-mail do klienta"]:::malgosia
        S3["🔁 Klient: odpowiada lub oddzwania — co chce, czego nie chce"]:::klient
        S4a["🖥️ Pani Małgosia: tworzy zlecenie w systemie"]:::malgosia
        S4b["📄 Pani Małgosia: wysyła umowę i wystawia FV proforma ❓<br/>(~15 min, zależnie od liczby nośników)"]:::verify
        S5["⏰ Pani Małgosia: przypomnienie o zwrocie umowy i plikach<br/>(~1 min)"]:::malgosia
        S6["📥 Klient: odsyła podpisaną umowę i pliki graficzne ❓"]:::verify
        S7["📄 Pani Małgosia: wprowadza umowę do systemu ❓<br/>(~5 min)"]:::verify
        KONIEC["⛔ Po podpisaniu umowy — dalsza realizacja poza zakresem tego schematu"]:::www
        S1 --> S2 --> S3 --> S4a --> S4b --> S5 --> S6 --> S7 --> KONIEC
    end

    KS["💰 KSIĘGOWOŚĆ<br/>❓ prawdopodobnie całkowicie zewnętrzna<br/>powiązanie z FV — do weryfikacji"]:::verify
    S4b -.->|"FV proforma ❓"| KS

    classDef malgosia fill:#ede9fe,stroke:#7c3aed,stroke-width:2px,color:#5b21b6;
    classDef klient fill:#dcfce7,stroke:#16a34a,stroke-width:2px,color:#166534;
    classDef verify fill:#ffe4e6,stroke:#e11d48,stroke-width:2px,color:#9f1239;
    classDef www fill:#f1f5f9,stroke:#94a3b8,stroke-width:1px,color:#475569,stroke-dasharray:5 5;
```

---

## 4. Kto ma jakie dane

| Kto / co | Jakie dane ma | Skąd je dostaje | Co wysyła dalej |
|---|---|---|---|
| 🟦 **Baza danych** | nośniki, rezerwacje, klienci, zlecenia, (umowy/FV ❓) | zapisy robione przez Panią Małgosię w systemie | dane do systemu i na stronę (nośniki) |
| 🟦 **System obsługi** | to, co w bazie + ekrany do pracy | z bazy danych | zapisuje z powrotem do bazy danych |
| 🟪 **Pani Małgosia** | ustalenia z klientem, oferty, stan zamówień | od klienta (telefon / e-mail) oraz z systemu | oferty, umowy, FV, przypomnienia → do klienta |
| 🟩 **Klient** | swoje zapytanie, ofertę, umowę, FV, pliki | od Pani Małgosi | decyzja, podpisana umowa, pliki graficzne |
| 🟥 **Umowy + Księgowość** ❓ | umowy, faktury | ❓ do weryfikacji z właścicielem | ❓ do weryfikacji z właścicielem |
| ⬜ **Strona wielkiformat.pl** | dane nośników do wyświetlania (mapa, galeria) | z bazy danych | dziś nic operacyjnie; planowane: zapytania RFQ |

---

## ❓ Do weryfikacji z właścicielem (czerwone elementy)

1. Czy **umowy** i **FV proforma** powstają w tym samym systemie, czy częściowo poza nim?
2. Czym dokładnie jest **księgowość** i jak łączy się z fakturami (czy to całkiem zewnętrzna firma/program)?
3. Jak klient **odsyła pliki graficzne** (mailem? innym kanałem?).

*Gdy te punkty się potwierdzą, na życzenie dorobię wariant „to-be" — gdzie da się to usprawnić i zautomatyzować.*
