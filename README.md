# Dia Lemma – landningssida

Angular 22, en enda sida utan scroll: bakgrundsvideo i helskärm, en stor text i mitten,
skivomslag att bläddra mellan nere till höger med länk till spåret på SoundCloud, och
knappar till YouTube, Instagram och X nere till vänster.

## Köra lokalt

```
npm install
npm start
```

Öppna sedan http://localhost:4200.

## Byta innehåll

Allt innehåll ligger i `src/app/site-content.ts`: bakgrundsvideo, den stora texten, omslag,
SoundCloud-adresser och länkar. Egna filer läggs i `public/media/`.

Färger och typsnitt ligger som variabler överst i `src/styles.css`.

## Publicera på GitHub Pages

1. Lägg projektet i ett GitHub-repo med grenen `main`.
2. I repot: Settings → Pages → Source: **GitHub Actions**.
3. `deploy.yml` ska ligga i `.github/workflows/`. Därefter bygger och publicerar varje
   push till `main` sidan.
4. Eget domännamn: Settings → Pages → Custom domain, och peka domänens DNS mot GitHub Pages.
