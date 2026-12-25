# Jasmine's birthday surprise
Plain HTML/CSS/JS. No install, no build.

    index.html  style.css  script.js  config.js
    assets/photos/1.jpg ... 5.jpg    assets/music/

- Run locally: open index.html, or `python3 -m http.server`.
- Photos: replace files in assets/photos (or edit the list in config.js).
- Text: birthday message and captions are in config.js; other lines are in index.html.
- Music: put your MP3 at assets/music/song.mp3. Without it a soft built-in melody plays.

## Deploy on Vercel
1. Unzip.
2. Create a GitHub repository (Private) and upload the folder's contents, with index.html at the top level.
3. On vercel.com: Add New > Project > import that repository.
4. Framework preset "Other", leave build command empty, press Deploy.
5. Open the link on your phone, check it once, then send it to her.

Anyone who has the link can see the photos. To take it down, delete the project in Vercel.
