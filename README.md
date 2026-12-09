# AHON TA! Website

The site runs on Node.js 22.13 or later. Railway starts it with `npm start` and
provides the listening port through `PORT`.

The visitor counter stores its SQLite database in `AHONTA_DATA_DIR`, or in
`RAILWAY_VOLUME_MOUNT_PATH` when a Railway volume is attached. For visitor
counts that survive redeployments, mount a volume at `/data`; without a volume,
the platform's container filesystem is temporary.

The awareness film is embedded from the existing YouTube upload so the large
local MP4 does not need to be committed to GitHub.
