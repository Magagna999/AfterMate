# Privacy policy – AfterMate

**Last updated:** 31 December 2026

**In short:** AfterMate runs entirely on your device. The developer **does not receive, collect or sell any personal data**: no accounts, no servers, no analytics, no ads. The data the extension saves stays in your browser and you control it.

## Who is responsible for what
- **Project developer:** Magagna999 (independent, open-source project). **Contact:** open an issue in the [project repository](https://github.com/Magagna999/AfterMate/issues/new/choose). {{contact}}{{/contact}}
- Because the extension sends no data to the developer, the developer has no access to what AfterMate saves on your device: you are in full control.
- The services you contact at your request (chess.com, Lichess, GitHub) are **independent controllers** of the data they receive and have their own privacy notices.

## Data that stays on your device
Saved only in your browser’s `chrome.storage.local`, never sent to any server of ours:
- the **chess.com username** (and, if you use it, Lichess) you type, and your **preferences** (language, speed, engine, board theme, game source selector, state of the quick start and of the version already seen);
- **analyses already computed** and **downloaded months of games** (rotating cache: at most 15 analyses and 12 months, within a few MB);
- **statistics of the games you analyzed** (accuracy, mistakes, openings, endgames), **training exercises** and day streaks, and your saved **repertoire**;
- the **profiles per username** and each one’s **weekly plan**. They are not a protected sign-in: anyone using the device can pick any profile; you remove them in Settings; a profile left with no data is removed when you switch to another;
- your **progress in guided games** (which move you reached and how many you found);
- your **best score in coordinate practice** (one number for White and one for Black);
- the current or just finished **game against the computer** (moves, colour, level and mode): only one is kept, and a new one replaces it.

**Retention:** until you delete them (see “Your rights”) or remove the extension; caches empty themselves beyond the limits above.

## The chess.com page you have open
The content script only reads the game ID and the players’ names from the URL and the page, to pre-fill fields, and looks for a “game over” element (class names only) to know that the game has ended. The same check, together with the page address, tells whether there is a game that is not over yet: in that case the AfterMate computer opponent does not move. It does not read or transmit moves, messages or other content.

## Web app (phone version)
The web app is the same AfterMate opened in the browser (`https://magagna999.github.io/AfterMate/app/`). The same rules apply, with these differences:
- data is kept in the browser storage for that site (IndexedDB), on your device; delete it with “Delete all data” or by clearing the site data in your browser;
- the files are served by **GitHub Pages**: like any website, GitHub sees your IP address (see its policy). After the first start a copy stays on the device so that it works offline;
- it does not read pages of other sites. There is no Chrome permission for Lichess: it is contacted only when you press the related button.

## Network communication and recipients
- **chess.com:** the extension only calls the public API (`https://api.chess.com/pub/…`) to download the public profile, statistics and games of the requested username (including an opponent you want to study). chess.com sees your IP address and the requested username, like any website.
- **Lichess (optional):** only if you use “Load my games from Lichess” (sends the Lichess username you typed) or “Analyze this game” from a link or a lichess.org tab (sends the game ID). Chrome asks for permission the first time, on click, and you can revoke it from the Lichess box in the Game tab. Only **finished** games are read. No chess.com usernames, positions or other data are sent.
- **GitHub (only if you click):** “Report a problem or suggest an idea” opens the issues page in a new tab; the extension sends nothing by itself. What you write there you publish yourself: do not include usernames or personal data.
- The Stockfish engine and the chess library are included and run locally (WebAssembly): no position is sent to external services.
- **Transfers outside the European Economic Area:** requests go from your browser to those services, which may be located or use providers outside the EU (for example chess.com is operated by a company based in the United States). Their own notices apply to those transfers: [chess.com](https://www.chess.com/legal/privacy), [Lichess](https://lichess.org/privacy), [GitHub](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement).

## Legal basis and storage on your device
Since the developer does not process your data, there is no processing for the developer to justify. On your side, the extension uses browser storage only to provide the service you asked for (**strictly necessary**, Art. 5(3) ePrivacy Directive: this is why there is no cookie banner), and contact with Lichess happens only with your explicit consent (the permission Chrome asks for on click).

## Other people’s data
When you study an opponent, the extension shows on your device data that is **already public** on chess.com (username, rating, games). It is not collected or sent to anyone; it stays in a rotating local cache that you can delete.

## Children
AfterMate is not aimed at children and collects no data. Chess.com and Lichess have their own age limits and rules for minors.

## Automated decisions
None. Statistics, evaluations and tips are local calculations for information and training only.

## Your rights and how to exercise them
Since the developer does not hold your data, the developer cannot access, change or delete it for you: you can do it yourself, right away, in the extension.
- **Access and portability:** “Export data” (Progress tab) saves statistics, exercises, repertoire, best scores and settings to a JSON file on your device; “Import data” reads it back. The file is not sent to anyone.
- **Erasure:** “Delete all data” (Settings) deletes everything AfterMate saved and revokes the Lichess permission; “Reset statistics” (Progress tab) deletes only the statistics; removing the extension or the site data in Chrome settings deletes everything.
- **Rectification and objection:** the data is what you typed and you edit it directly.
- **Towards chess.com, Lichess and GitHub:** exercise your rights with them, under their notices.
- **Complaint:** you can contact the supervisory authority of your country (in Italy, the [Garante per la protezione dei dati personali](https://www.garanteprivacy.it)).

## Security
All code is in the package (no remote code) and network requests use HTTPS only. Saved information is that of your browser profile: protect your device and your browser account. The “Diagnostic report” (Settings) contains your username and game IDs: check it before sharing it.

## Other features
- **Icon badge:** at the end of an analysis, if you are not looking at the panel, the icon shows a “✓”. It is only a local mark (no system notification, no extra permission) and can be turned off.
- **Clipboard and Lichess:** “Open on Lichess” copies the annotated PGN to the clipboard only when you press it and opens `lichess.org/paste` in a new tab: you paste the text yourself. The share image is created locally and saved to your device; “Share” hands it to your device’s share menu and you choose where to send it.
- **Picking up where you left off (web app):** the browser on your device also keeps the last open screen, the game under review and the latest loaded games; “Delete all data” removes these too.
- **Pasted PGN:** everything stays local, nothing is sent.

## Changes to this policy
If something important changes (for example a new service contacted), the date above changes and the extension’s “What’s new” box says so. Earlier versions are in the repository history.

## Voluntary support
The Settings contain a “Buy me a coffee” link (https://buymeacoffee.com/chessking) that opens the Buy Me a Coffee donation page in a new tab. It is optional, no feature depends on it and the extension sends nothing by itself: any payment data is handled only by Buy Me a Coffee, under its own policy.

## Contact
Open an issue in the [project repository](https://github.com/Magagna999/AfterMate/issues/new/choose) (without personal data). To report a vulnerability use the private report described in `SECURITY.md`.
