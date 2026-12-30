# Spanish practice (offline web app)
- index.html: page and styles. app.js: logic. data.js: all words (edit here to add lessons).
- sw.js: offline cache. Bump VERSION on every change so phones update next time they open it online.
- Progress lives in the phone's localStorage (key es-practice-v2) and survives updates.
- audio/ and audio.js: one MP3 per Spanish text, made by ../tools/make_audio.py (Piper es_ES sharvard voice, checked with Whisper). Run it again after adding words; it only makes missing clips.
- Six short words have no clip on purpose (listed at the top of audio.js); make_audio.py would make them again, so delete those clips afterwards or skip them.
