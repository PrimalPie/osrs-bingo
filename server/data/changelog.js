const CHANGELOG = [
  {
    date: '2026-12-01',
    entries: [
      { type: 'feature', description: 'Added The Fractured Archive raid to the boss list, with its icon and WiseOldMan KC tracking (the_fractured_archive).' },
      { type: 'fix', description: 'Admin tile and event editors were cut off at the top and bottom on smaller screens, hiding the Save button; they now scroll when taller than the window.' },
    ],
  },
  {
    date: '2026-10-27',
    entries: [
      { type: 'feature', description: 'UI revamp — a clan member redesigned the site to fix readability complaints from the last event. The pixel-art theme has had a full visual pass (board, admin, captain, login, and changelog pages), and the Classic theme has been retired now that everyone\'s moved to the new look.' },
      { type: 'feature', description: 'End-of-event countdown — the board now shows "Ends in" with a live countdown to the event\'s end date, next to the tile count and last WOM sync time.' },
      { type: 'improvement', description: 'Unselected board tiles now show their target (e.g. "5m XP", "250 KC", "1x Drop") instead of blank space until a team is picked.' },
      { type: 'fix', description: 'Admin > Tiles grid — tile borders were invisible against the filled-tile background; tiles are now sized up with clearer borders and icons.' },
      { type: 'fix', description: 'Board layout — the standings panel could wrap below the board on wider boards and was misaligned with the tile grid; both are now fixed and the page stays centered at any board size.' },
      { type: 'fix', description: 'OR-condition tiles tracked via WiseOldMan — the second condition could get permanently stuck at 0 progress; WOM sync now updates both conditions correctly.' },
      { type: 'fix', description: 'Reverting an approved submission now restores the exact progress amount that was credited, instead of occasionally under-crediting a team when the original approval had been capped at the tile target.' },
      { type: 'improvement', description: 'Various backend reliability and security hardening fixes.' },
    ],
  },
  {
    date: '2026-10-14',
    entries: [
      { type: 'fix', description: 'Fixed blank item icons for drops whose names need capitalization beyond the first word (e.g. "Blood Moon helm", "Tome of Fire (empty)") — the icon lookup was forcing every word after the first to lowercase, which broke the OSRS Wiki image link for these items.' },
    ],
  },
  {
    date: '2026-09-17',
    entries: [
      { type: 'feature', description: 'New pixel-art theme is now the default look for the site — a floating nav bar, a Hallowfell crossed-swords icon, and a fully re-themed dark palette across the board, captain dashboard, and admin panel.' },
      { type: 'improvement', description: 'Bingo tile text (labels, KC/XP progress counts, column and row headers) sized up for readability in the new theme.' },
    ],
  },
  {
    date: '2026-08-24',
    entries: [
      { type: 'feature', description: 'Boss icon added for TzKal-Zuk (Inferno).' },
      { type: 'feature', description: 'Boss icons and tile support added for 19 previously-missing bosses: TzTok-Jad, The Gauntlet, The Corrupted Gauntlet, Chaos Fanatic, Crazy Archaeologist, Deranged Archaeologist, Mimic, Scurrius, Skotizo, Yama, Brutus, Lunar Chests, Mad Angel, Shellbane Gryphon, Doom of Mokhaiotl, Phosani\'s Nightmare, Theatre of Blood (Hard Mode), Tombs of Amascut (Expert Mode), and Chambers of Xeric (Challenge Mode).' },
      { type: 'fix', description: 'Beta theme now actually loads its pixel font — a Content-Security-Policy header was silently blocking Google Fonts, so the beta theme was rendering a plain monospace fallback instead of Pixelify Sans.' },
    ],
  },
  {
    date: '2026-08-23',
    entries: [
      { type: 'feature', description: 'WOM progress overrides — admins can manually correct a team\'s progress on any WOM-tracked XP/KC tile from a new "WOM Progress Overrides" panel in Admin > Events. Enabling override for a row locks it against the automatic WOM sync, so the manual value sticks until override is turned back off.' },
      { type: 'fix', description: 'Drop tile and item icons switched from the retired RuneLite item cache to the OSRS Wiki, removing the brown shadow that was showing on drop tile icons.' },
      { type: 'feature', description: 'Boss icon added for Maggot King.' },
    ],
  },
  {
    date: '2026-06-02',
    entries: [
      { type: 'feature', description: 'Automated database backups — a daily snapshot of the database is taken automatically while an event is active, plus a snapshot on every event start and end (both auto-scheduled and manual). Backups use SQLite\'s VACUUM INTO for consistency and are stored in the data volume under backups/daily/ and backups/events/.' },
      { type: 'feature', description: 'XP tiles last sync timestamp on the public board — a "XP Tiles Last Sync\'d" line appears below the live indicator showing the time of the last WOM sync converted to the viewer\'s local timezone. Shows "Not yet synced this session" after a server restart.' },
      { type: 'improvement', description: 'WOM sync interval reduced from 3 hours to 2 hours based on player feedback.' },
      { type: 'improvement', description: 'Event column added to the Users table in the admin panel, showing which event each captain\'s team belongs to.' },
      { type: 'improvement', description: 'Captain By Tile tab now falls back to the most recently completed event when no event is active, with an amber banner indicating the event has ended. Previously showed a blank "No active event" state.' },
      { type: 'feature', description: 'Boss icons added for The Royal Titans and Sol Heredit.' },
    ],
  },
  {
    date: '2026-05-29',
    entries: [
      { type: 'feature', description: 'OR condition tiles — tiles can now have two separate completion targets. Either condition completing the tile counts as a completion. When approving a submission for an OR tile, captains select which condition the count applies to. The board shows dual progress bars and X/Y or X/Y progress text for these tiles.' },
      { type: 'feature', description: 'Captain badge on team rosters — the team captain is sorted to the top of the roster on the board page and shown with a highlighted "Cap" badge, matched by OSRS name.' },
      { type: 'improvement', description: 'Login is now case-insensitive — captains can log in regardless of the capitalisation used when their account was created.' },
      { type: 'fix', description: 'Discord bot now correctly blocks manual KC submissions for tiles tracked via the event-level WOM metric (previously only per-tile WOM competition IDs were checked, allowing submissions to slip through).' },
    ],
  },
  {
    date: '2026-05-23',
    entries: [
      { type: 'feature', description: 'Clue scroll tile support — KC tiles with a clue_scrolls_* WOM metric now display a specific label (e.g. "Medium Clues", "Hard Clues") instead of "KC" throughout the board, captain view, and admin panel.' },
      { type: 'feature', description: 'Reward casket icons — the tile icon picker shows all six reward caskets (beginner through master) when editing a clue scroll tile, replacing the boss list.' },
      { type: 'feature', description: 'Board preview for admins — a Preview Board button appears on the countdown page when a setup event exists, letting admins verify the tile layout before the event goes live.' },
      { type: 'improvement', description: 'Setup event boards are now private — the board endpoint returns 403 for unauthenticated requests while an event is in setup. The layout is only visible to admins until the event is activated.' },
    ],
  },
  {
    date: '2026-05-22',
    entries: [
      { type: 'improvement', description: 'Security headers hardened — Content-Security-Policy and Permissions-Policy headers added; X-Powered-By header removed.' },
      { type: 'fix', description: 'CORS origin corrected to the production domain, removing the leftover localhost development origin from API responses.' },
      { type: 'improvement', description: 'Item search endpoint now requires authentication, limiting it to captains and admins.' },
    ],
  },
  {
    date: '2026-05-16',
    entries: [
      { type: 'fix', description: 'Admins can no longer edit or delete other admin accounts. The password field and action buttons are hidden in the UI, and the server enforces the restriction with a 403.' },
      { type: 'feature', description: 'Submission revert — admins can revert any approved submission back to pending for re-review. The tile progress is rolled back automatically and the board updates live. A Revert button appears on approved entries in the History tab (admin only).' },
      { type: 'improvement', description: 'Submission history now has an event dropdown. Select any past or current event to filter the list, or choose "All events" for the full unfiltered view. The dropdown is shared between captains and admins and only appears when more than one event exists.' },
      { type: 'fix', description: 'Express trust proxy setting corrected — rate limiting now accurately identifies client IPs when the app is behind a reverse proxy (e.g. Nginx, Cloudflare).' },
    ],
  },
  {
    date: '2026-05-07',
    entries: [
      { type: 'feature', description: 'Discord tile completion announcements — when a submission is approved and a tile is fully completed, a message is posted to a configurable announcement channel. Set the channel in Admin > Settings (or via the DISCORD_ANNOUNCEMENT_CHANNEL_ID env var as a fallback). The message names the team and tile.' },
      { type: 'feature', description: 'Admin Settings tab — a new Settings tab in the admin panel lets admins configure the Discord announcement channel ID without touching the server environment file.' },
      { type: 'fix', description: 'Captains can no longer view submissions for tiles belonging to other teams via the per-tile submission endpoint.' },
      { type: 'feature', description: 'Team rosters on the board page — a collapsible "Team Rosters" section below the board lists every team\'s members with their Discord username and OSRS name. Visible to all viewers during and after an event.' },
      { type: 'feature', description: 'CSV export — an "Export CSV" button on the board page downloads the current standings as a spreadsheet. Includes rank, team name, tiles completed, and (in points mode) tile points, line bonus, total score, and lines completed. Also available on the previous event board.' },
      { type: 'improvement', description: 'Events now auto-activate and auto-complete based on their start and end dates. The server checks every 60 seconds — no admin action needed for events to go live or close on schedule. Both transitions are logged in the audit log under the system actor.' },
      { type: 'feature', description: 'Previous event results on the board page — when no event is active, the most recently completed event is shown below the countdown. Click "View Board" to see the final standings, a winner banner, and the full board with the winning team pre-selected. Any team can be clicked to see their final progress.' },
      { type: 'feature', description: 'Drag-and-drop tile reordering — drag any tile onto another to swap their positions. Available in the Board Generator preview (before applying) and in Admin > Tiles (for setup events). The generator shows a "Rearranged" badge and a Reset Order button; the admin grid shows an "Unsaved layout changes" bar with Save Layout and Reset buttons.' },
      { type: 'improvement', description: 'Tile editing and reordering are disabled in Admin > Tiles while an event is active. A warning banner explains why and prompts you to end the event first.' },
    ],
  },
  {
    date: '2026-05-06',
    entries: [
      { type: 'feature', description: 'Points game mode — events can now be set to Blackout (first to complete every tile) or Points (5 pts per tile, 50 pt bonus for completing a full row, column, or diagonal). Mode is chosen when creating an event and can be changed at any time via Edit.' },
      { type: 'feature', description: 'Live scoreboard on the board page — teams are ranked by score (points mode) or tiles completed (blackout mode) with a crown for the current leader. Standings update in real time as submissions are approved.' },
      { type: 'feature', description: 'Rules helper text below the scoreboard explains the active game mode at a glance.' },
      { type: 'feature', description: 'Board generator now auto-assigns icons — boss tiles use locally cached hiscores icons, skill tiles use the skill icon cache, and drop tiles use their RuneLite item IDs. Icons are written to the database on apply, so no manual icon selection is needed after generating a board.' },
      { type: 'feature', description: 'Untradable item search — the tile icon picker now includes a curated list of untradable items (combat capes, void set, graceful, skilling outfits, Theatre of Blood and Chambers of Xeric ornament kits, HMT uniques such as Sanguine Dust, and boss pets). These appear before GE results and use RuneLite item cache icons.' },
      { type: 'fix', description: 'Board grid cells now have a consistent fixed height using CSS Grid (replacing the previous HTML table layout). Tiles with longer labels no longer expand their row, keeping the board visually uniform.' },
    ],
  },
  {
    date: '2026-05-05',
    entries: [
      { type: 'feature', description: 'Board Generator — admin-only sandbox at /generate. Choose total players, number of teams, board size (5×5 or 7×7), duration, and difficulty/category mix. Targets scale automatically by team size and event length (linear for XP, square-root for KC, fixed for rare drops). Preview the colour-coded grid before applying it to any event.' },
      { type: 'improvement', description: 'Event start and end dates now include a time component. Admins enter the time in UTC; the board countdown counts down to the exact start time rather than midnight.' },
      { type: 'improvement', description: 'Board countdown displays the event start time converted to each viewer\'s local timezone, labelled with their GMT offset (e.g. "Local Time (GMT+1)").' },
      { type: 'fix', description: 'Edit Event modal is now wider with start and end date/time pickers stacked vertically, preventing the inputs from being cramped.' },
      { type: 'feature', description: 'Events now have configurable start and end dates (UTC). Set them when creating or edit them later — useful for pre-creating events before dates are confirmed.' },
      { type: 'feature', description: 'Countdown timer on the board page — when no event is active, the page shows the next upcoming event name and a live countdown to its start date (UTC).' },
      { type: 'feature', description: 'Edit button on each event row in the admin panel — change the name, WOM competition ID, and start/end dates at any time without recreating the event.' },
      { type: 'improvement', description: 'Only one event can be active at a time — activating an event now returns an error if another is already active, preventing accidental double-activation.' },
      { type: 'feature', description: 'Event-level WOM competition ID now acts as the master competition for all WOM-tracked tiles. Set the metric on a tile (e.g. zulrah, fletching) and it pulls gains for that metric from the event competition using the ?metric= preview parameter — no separate competition per tile needed. Per-tile competition IDs still work as overrides.' },
      { type: 'improvement', description: 'KC tiles can now set a WOM metric name (boss name, e.g. zulrah) to enable auto-tracking via the event competition, matching how XP tiles work.' },
    ],
  },
  {
    date: '2026-05-04',
    entries: [
      { type: 'improvement', description: 'WOM sync interval increased from 3 minutes to 3 hours to respect WiseOldMan API best practices. A manual Sync Now button on the Events tab allows an immediate update at any time.' },
      { type: 'improvement', description: 'Login rate limiting — accounts are locked out after 10 failed attempts in a 15-minute window to prevent brute-force attacks.' },
      { type: 'improvement', description: 'Password minimum length of 8 characters enforced on account creation and password resets.' },
      { type: 'improvement', description: 'Username validation — only letters, numbers, underscores, and hyphens accepted (max 32 characters).' },
      { type: 'improvement', description: 'Role values validated on account create and update — only admin, captain, and member are accepted.' },
      { type: 'fix', description: 'Screenshot file extension whitelist in the Discord bot — only jpg, jpeg, png, gif, and webp are accepted, falling back to png for unrecognised extensions.' },
      { type: 'fix', description: 'Captains can no longer approve, reject, or view submissions belonging to other teams.' },
      { type: 'fix', description: 'Submission history now reads the captain\'s team from the database rather than the JWT, preventing stale data after a team reassignment.' },
    ],
  },
  {
    date: '2026-05-03',
    entries: [
      { type: 'feature', description: 'Per-tile WOM competition IDs — XP and KC tiles can each reference their own WOM competition for auto-tracking, replacing the single per-event ID.' },
      { type: 'feature', description: 'KC tiles now support WOM auto-tracking. Set a competition ID on any KC tile and Discord submissions are no longer needed for it.' },
      { type: 'feature', description: 'Audit log in admin panel — tracks submission approvals/rejections, user management actions, event status changes, and team roster changes.' },
      { type: 'feature', description: 'Changelog page (this page) — publicly visible record of all features and fixes.' },
      { type: 'fix', description: 'WOM API endpoint updated from deprecated /participants sub-route to the current /competitions/:id response structure.' },
      { type: 'fix', description: '/auth/me now reads fresh user data from the database on every request, so role or team changes made by an admin take effect immediately without requiring a re-login.' },
      { type: 'fix', description: 'Captain team scope enforced on the server — captains can only add or remove members from their own team, not any team.' },
      { type: 'improvement', description: '/teams/mine reads team assignment from the database rather than the JWT, preventing stale data after an admin reassigns a captain.' },
    ],
  },
  {
    date: '2026-04-22',
    entries: [
      { type: 'feature', description: 'Bingo event management with configurable board sizes from 3×3 up to 12×12.' },
      { type: 'feature', description: 'Three tile types: Drop (manual screenshot submission), Kill Count (manual or WOM auto-tracked), and XP (WOM auto-tracked).' },
      { type: 'feature', description: 'Discord bot for submission intake. Members post in their team channel using the format `A1 - Item Name` with a screenshot attached.' },
      { type: 'feature', description: 'Captain dashboard with Pending, History, By Tile, and My Team tabs for managing submissions and team rosters.' },
      { type: 'feature', description: 'Submission approve/reject flow with Discord reactions (✅/❌) and automatic reply messages sent back to the submission channel.' },
      { type: 'feature', description: 'Screenshot lightbox — click any submission image to view it full screen.' },
      { type: 'feature', description: 'Live board view with team selector. Selecting a team overlays their progress on every tile.' },
      { type: 'feature', description: 'Boss and skill icons loaded from the Jagex CDN and cached locally, used throughout the tile editor and board.' },
      { type: 'feature', description: 'WOM XP tile auto-tracking — polled every 3 minutes, progress updates pushed live to the board via WebSocket.' },
      { type: 'feature', description: 'Admin panel covering events, tiles, teams, users, and board viewer for historical events.' },
      { type: 'feature', description: 'Event reactivation — completed events can be reopened from the admin panel.' },
      { type: 'feature', description: 'User accounts with admin and captain roles. Admins create accounts and assign captains to teams.' },
      { type: 'feature', description: 'Docker deployment with a persistent data volume for the database, uploads, and icon cache.' },
      { type: 'fix', description: 'Discord bot invalid-format reply only fires when a message starts with a coordinate pattern, avoiding noise in general team channel chat.' },
    ],
  },
];

module.exports = CHANGELOG;
