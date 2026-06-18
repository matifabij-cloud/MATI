# Centrum Kosmetologii Tatiana Frieze — strona internetowa

Profesjonalna, elegancka strona one-page (jednostronicowa) dla gabinetu
kosmetologicznego **Tatiana Frieze** w Łodzi.

Strona jest w pełni statyczna (HTML + CSS + JavaScript), bez żadnych zależności
i procesu budowania — wystarczy otworzyć `index.html` w przeglądarce lub
opublikować pliki na dowolnym hostingu.

## ✨ Co zawiera strona

- **Hero** z hasłem przewodnim i przyciskiem rezerwacji
- **O mnie** — sekcja o Tatianie Frieze
- **Zabiegi** — 9 kafelków z ofertą kosmetologiczną
- **Dlaczego my** — atuty gabinetu
- **Galeria** — siatka zdjęć + link do Instagrama
- **Opinie** — recenzje Klientek
- **Kontakt + godziny otwarcia** — z mapą Łodzi oraz dynamicznym statusem
  „Otwarte / Zamknięte” obliczanym na żywo z aktualnej godziny
- Responsywność (mobile / tablet / desktop), menu mobilne, animacje przy
  przewijaniu, dane strukturalne SEO (schema.org `BeautySalon`)

## 🕘 Godziny otwarcia (wpisane na stronie)

| Dzień         | Godziny       |
|---------------|---------------|
| Poniedziałek  | Zamknięte     |
| Wtorek        | 09:00 – 20:00 |
| Środa         | 09:00 – 20:00 |
| Czwartek      | 09:00 – 20:00 |
| Piątek        | 09:00 – 20:00 |
| Sobota        | 09:00 – 13:00 |
| Niedziela     | Zamknięte     |

## 📂 Struktura plików

```
.
├── index.html            # cała treść strony
├── assets/
│   ├── css/style.css     # style i responsywność
│   └── js/main.js        # menu, animacje, status godzin
└── README.md
```

## ✅ Dane na stronie

Uzupełnione prawdziwymi danymi gabinetu:

- **Adres:** ul. Kwiatowa 10, 94-238 Łódź (z mapą Google)
- **Telefon:** 668 201 284 (klikalny, z przyciskiem „Zadzwoń”)
- **E-mail:** tatianafrieze@interia.pl
- **Opinie:** 3 prawdziwe recenzje z Google
- **Zabieg sygnaturowy:** masaż Kobido (wyróżniony w ofercie i „O mnie”)

## 📸 Co warto jeszcze podmienić

1. **Zdjęcia** — w sekcji „O mnie” i „Galeria” użyto tymczasowych zdjęć
   poglądowych (Unsplash). Warto wstawić prawdziwe zdjęcia gabinetu, zabiegów
   i efektów — wystarczy zmienić adresy `src="..."` na własne pliki
   (np. w katalogu `assets/img/`).
2. **Cennik** — opcjonalnie można dodać ceny do kafelków zabiegów.
3. **Rezerwacja online** — w razie potrzeby można podpiąć np. Booksy.

## 🚀 Jak opublikować

- **GitHub Pages:** w ustawieniach repozytorium → *Pages* → wybierz gałąź,
  katalog `/root`. Strona będzie dostępna pod adresem
  `https://<użytkownik>.github.io/<repo>/`.
- **Dowolny hosting:** wgraj pliki przez FTP — wystarczy, że `index.html`
  jest w katalogu głównym.
- **Lokalnie:** po prostu otwórz `index.html` w przeglądarce.

## 🔗 Social media

- Instagram: https://www.instagram.com/twoja_kosmetolog_lodz/
- Facebook: https://www.facebook.com/CentrumKosmetologiiTatianaFrieze/
