# Derry Simulator

<img width="1917" height="1197" alt="screenshot 1" src="https://github.com/user-attachments/assets/9879e4ea-2163-48af-8377-b49d78f6d10f" />

A satirical 2.5D isometric browser game set in Derry/Londonderry, Northern Ireland. Stack 20 pallets to build a bonfire — solo or in up to 8-player co-op.

## Disclaimer
This is a satirical fan project. None of the included locations, businesses, or organisations are affiliated with, endorse, or sponsor this game. This game does not endorse violence or sectarianism.

## Privacy Notice
This game does not require an account, and I do not collect, store or sell personal data. High scores, settings and your character are saved locally in your browser (`localStorage`). Clearing your browser data deletes them.

The game is hosted on GitHub Pages, which, like any web host, can see your IP address.

**Co-op (optional, up to 8 players)** uses third-party services that I do not run:

- **Loading co-op:** the PeerJS library is downloaded from unpkg or jsDelivr.
- **Finding a room:** the PeerJS server matches your room code to the host.
- **Direct connection:** where possible, players connect directly using WebRTC, with help from Google and PeerJS servers. Other players in the room may be able to see your IP address.
- **Relay connection:** the game also connects to free public relay servers (EMQX, HiveMQ, shiftr.io and Eclipse Mosquitto) while you host or join a room. If a direct connection fails, game messages go through one of them. These messages are encrypted using a key made from the room code, so only share your code with people you trust.

These services can see your IP address, and their own privacy policies apply. Other players in the room receive your chosen player name, your character's appearance and what you do in the game. Please do not use your real name if you would rather keep it private.

Solo Play does not use any of the co-op services. Opening the Host Co-op or Join Co-op screen loads the PeerJS library.
## Contact & Takedown Requests
For enquiries, copyright, or removal requests, please contact: `gregsummers707@gmail.com`

## AI Disclosure
This project was developed with AI coding assistance (including Claude) alongside manual direction, testing, and iteration.

## Copyright
© 2026 TM45634592349. All rights reserved.

## Play here
https://tm45634592349.github.io/Derry-Simulator/

## Support the Project
Enjoying the game? You can support future updates by buying me a pint!

[![Buy Me a Pint](https://img.shields.io/badge/Buy%20Me%20a%20Pint-%F0%9F%8D%BA-FFDD00?style=for-the-badge)](https://ko-fi.com/derrysimulatorgame)
