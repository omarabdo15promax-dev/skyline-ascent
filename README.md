# SKYLINE ASCENT

An original browser-based, third-person online multiplayer climbing game. The project includes a dedicated Node.js server, SQLite database, original procedural 3D world, and a WebGL 2 client. No external npm packages or assets are required.

## Run on Windows

1. Install Node.js 22.13 or later (Node.js 24 LTS is also suitable) from the official Node.js website, if it is not already installed.
2. Extract this ZIP completely. Open the `skyline-ascent` folder.
3. Double-click `START-WINDOWS.bat`, or open a terminal in the folder and run `npm start`.
4. Open Chrome or Edge at **http://localhost:8080**. Hardware acceleration and WebGL 2 are required.
5. Create a game account using a nickname and a unique password. Select **Play Online**, or create a private room and share the invitation code with friends connected to the same server.

Keep the server terminal open while playing. On macOS/Linux run `npm start` in the extracted folder, then open the same address.

## Play with friends

- **Same Wi-Fi/LAN:** On the host computer, use `ipconfig` on Windows to find the local IPv4 address. Friends on the same network open `http://HOST-LAN-IP:8080` in their browser. If Windows Firewall asks, only allow access on a trusted private network. Do not open router ports or expose your home computer to the public internet.
- **Different networks:** A public deployment is required. Deploy this folder to a trusted hosting service supporting Node.js, WebSockets, a persistent writable disk, and HTTPS. If you are not managing hosting yourself, have a trusted adult or server administrator handle this. Set `PORT` to the hosting service's assigned port, `DB_PATH` to a path on the persistent disk, and the start command to `npm start`. Use the resulting HTTPS URL on every player's browser. A private invitation code is not a URL and does not host the game. A public domain, hosting account, TLS, and security review are not included in the ZIP. Keep the application on one server process to share rooms and statistics. HTTPS and WebSocket upgrades must work through the host's reverse proxy. No public deployment has been performed.

## Controls

WASD or arrow keys: walk. Shift: run. Space: jump. Click the world to capture the mouse, move the mouse to orbit, scroll to zoom, Escape to release the cursor. Controller: left stick movement, right stick camera, A/Cross jump, L3 run. Settings allow choosing an outfit, resolution quality, and mouse sensitivity. Outfit changes apply when entering a new room. The current height is in meters. Follow the small gold route marker. Missing a platform can drop you to a lower one or back to ground. There are no checkpoints. Restart from ground is available in the HUD.

## Implemented

- Original 206.8 m course with 184 ascending platforms, eight themed sections, original low-poly models, background city, cranes, cargo, vehicle-like obstacles, scaffolding, sky islands, fog, clouds and a visual weather cycle.
- Dedicated Node HTTP/WebSocket server. Maximum 50 concurrent players per room; 30 Hz server simulation and 15 Hz state broadcasting; interpolation/extrapolation in the client. The server accepts normalized movement inputs, never client-supplied positions, and applies speed, gravity, jumping, platform landing and fall rules.
- Public rooms, private codes, server browser, visible names, current heights, leader in each room, reconnect (45-second reservation; physics continues), global records across rooms on a single database, player profiles and persistent friends.
- Quick chat with preset phrases, rather than unrestricted messaging. No private messaging or collection of real names or email addresses.
- Account passwords salted and hashed using scrypt, random hashed session tokens with a seven-day expiration, basic origin verification and rate limits, persistent SQLite records. Public production use requires HTTPS, security hardening and independent review. This is baseline anti-cheat, not a complete competitive anti-cheat solution.

## Tests

Run `npm test`. The included test script starts an isolated server and verifies registration/login, room creation/join, synchronized jump/movement, chat, friend requests/acceptance, reconnection, reset, profile, 50 simulated WebSocket connections in a room, and the reachability of every individual jump. The test uses a temporary database and deletes it afterward. The included automated server tests passed in the development environment. A full graphical playthrough, physical controller test, distributed network load test and production security audit were not performed; the development browser blocked local navigation and WebGL.

## Scope / known limitations

This is a functional multiplayer implementation intended as a playable first release, not an AAA-quality commercial game. Models are procedural low-poly geometry; lighting is directional with fog and approximate contact shadows, not physically based rendering or full dynamic shadow maps. Weather is cosmetic and local to the client. Jump-based parkour is implemented, not ledge-grabbing or full-body climbing. There is one route, four character outfit palettes, no matchmaking by region, no account recovery or moderation administration, no multi-server database replication, and no production hosting or security guarantee. The capacity test is local and short-duration; it does not establish production performance over the Internet. Room state is in memory; account records persist in SQLite. Back up the database and its WAL files using SQLite-aware tooling, not while blindly copying a live database.

## Files

- `server.js`: HTTP, multiplayer protocol, accounts, rooms, persistence
- `public/world.js`: deterministic world and shared physics
- `public/render.js`: WebGL 2 renderer, original geometry and animation
- `public/game.js`: client, UI, inputs and network interpolation
- `public/index.html`, `public/style.css`: interface
- `test.js`: automated integration and physics checks

Default database: `ascent.sqlite` in the project folder, created automatically on first launch. No account data is included in this download. Source code is included and editable.
