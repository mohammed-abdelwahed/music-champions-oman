# أبطال الموسيقى | Music Champions

**[Play it live | جرّب اللعبة](https://mohammed-abdelwahed.github.io/music-champions-oman/)**

An interactive educational game for the **Musical Skills** subject, Grades 1 to 4, Sultanate of Oman. Arabic-first, right-to-left, built to run in any phone or school browser with no install and no account.

لعبة تعليمية تفاعلية لمادة «المهارات الموسيقية» للصفوف 1 إلى 4 بسلطنة عمان، باسم الأستاذة سونيا حافظ.

<img width="720" alt="Music Champions start screen" src="https://github.com/user-attachments/assets/46c5843f-4f0b-4228-ade1-35a11d84c1b3" />

## Highlights
- Four grade levels with lessons and practice drawn from the Ministry teaching-content outline.
- Music terms taught through play: note values, bars and time signatures, treble clef, and traditional instruments and rhythms.
- Privacy by design: the only data is the student's first name, stored on their own device. No server, no tracking.
- Static site hosted on GitHub Pages: free to run and fast to load.

## Source and limits
Units, lessons and terms follow the official Ministry of Education document "teaching content for Musical Skills" (Terms 1 and 2, Grades 1 to 4). The student textbook text was not available. Questions and exercises are original. A teacher should review them.

المصدر: وثيقة «المحتوى التدريسي لمادة المهارات الموسيقية» الرسمية (الفصل الأول والثاني، الصفوف 1 إلى 4). لم نطّلع على نص كتاب الطالب، والأسئلة والتدريبات أصلية، ويُفضّل أن تراجعها المعلمة.

## Development

This is a static site with no build step. Edit `index.html`, `app.css`, or `app.js`, then preview locally:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`. After publishing CSS or JavaScript changes, update the cache-version query in `index.html` so school browsers load the new files immediately.

## Project status

Live on GitHub Pages and maintained as a static browser app. Student progress stays on the student's own device; there is no account, server, or tracking.

## License and reuse
All rights reserved by the author. Made for a specific teacher and class; please ask before reuse. Contact: https://wa.me/96871787129

Author: [Mohammed Abdelwahed (محمد عبد الواحد)](https://github.com/mohammed-abdelwahed), software developer since 2007, founder of Digital Nuqta.
