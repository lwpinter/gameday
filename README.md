# One More Spin · Ren & Maka

Two people. One island. Endless possibilities.

## Run it

1. Open **game file 3** in VS Code. Use the index.html beside this guide. This folder contains the combined Ren and Maka edition.
2. In Extensions install Live Server by Ritwick Dey. Right-click **index.html** and choose **Open with Live Server**. You can also double-click the file for a quick desktop preview. Use localhost or HTTPS for offline installation and camera access.
3. Open the box, start, and customize Ren and Maka. Player two receives the last turn. A nickname changes the in-game label. The final scenes use the full names.
4. Read the rules and pass the phone for secret missions. Settings controls sound, vibration, crew editing and reset. Select an optional local audio track before the last activity, or choose one at replay. The selected file lasts for this browser session.
5. Spin or drag the wheel. Open the envelope. Choose another challenge for free or spend a reroll. Use Map to favor a neighborhood or leave Anywhere selected. Directions open an external map online. These are suggested stops and planning budgets. Confirm availability locally. Skip purchases freely.
6. Pause from a challenge to use the tabs. Return via Spin. Finish all eight to open Rewards and the final puzzle. Each completed adventure awards a sticker and one point to each winner, including both players on a team round. Extras are optional. There is no overall clock.
7. Choose favorite moments privately in Wrapped. Stop at **Unlock final spin** until you reach a good spot, then hand the phone to Maka. Let her choose freely. All responses allow scrapbook access.

## Keep your memories

Use the same phone, browser or home-screen installation and website address throughout. File previews, Live Server and a published site have separate storage. Avoid private browsing. Progress and submitted answers, including the ending, are saved in localStorage. Photos and completed drawings use IndexedDB. No account is needed. The game does not send responses or photos to a server. Local saves are unencrypted and accessible to anyone with the browser profile. Only take photos with permission.

The game saves at transitions and as you edit scrapbook notes. An unfinished input, current gesture or running competition may restart on reload. Resume from the opening dialog. Don't clear site data or use Start over until you've exported keepsakes. Storage may be evicted. If storage is unavailable, free space or switch to a normal browser before playing.

In Book swipe the paper or tap arrows. Drag a sticker or photo, then adjust size, angle or caption. Remove piece keeps a photo in the tray. Delete memory clears that page's media, notes and results while keeping progress and awards. Download the book or collage as JPEG. The hunt page also offers a five-shot strip. Use the system share or save menu if the browser opens an image instead of downloading it.

## Customize

Edit **config.js** with VS Code. Preserve commas and quotes. Names are Ren first and Maka second. Fill in nicknames, colors, jokes, favorite foods and flowers, or personal memories. Edit budget, venues, places and spots in the existing order. Add question fragments after “Who would” to questions. The main decks live in questions.js. To hide optional games, put IDs in disabledGames, for example ["mind","date"]. Available IDs are draw, rank, mind, either, laugh, sentence, truth, match, emoji, rps, flag, date, quiz, canoe, hula, sushi, shows and us.

The letter uses {her} for player two. Edit question, movie captions and dates there too. The last caption uses the favorite photo. Only use photos or music you are allowed to publish. Put public media in assets/images or assets/sounds and use relative paths in photos or music. Leave both empty for private use. Use the camera, file picker or audio selector during play for device-only media. Public source files reveal the story to anyone who reads them. Keep this guide private.

## The Ren and Maka edition

In config.js, **CONFIG.story.met** is October 23. The game substitutes **{met}** in the story text. You can edit the intro lines, voting prompts, quiz, spoken conversation cards, recap, collectible messages, and credits in the same section. Each quiz row contains the prompt, the correct answer, then distractors. The original eight adventures and the six new optional activities share the existing save. The spoken cards keep only the count you shared.

In Paddling Partners, press opposite pads within 360 ms of each other. On desktop press A and L. In Hula Showdown watch the sequence and repeat it in order. In Sushi Showdown match the displayed order from left to right. Tap a hidden object to add it to the Book sticker tray. Access the heart from the Book itself.

If you already played, update the files at the same address and reload online. Keep your browser data. Previously started questions remain in place until that challenge ends. A saved Wrapped slide resumes at the closest corresponding part of the updated recap.

## Rehearse

Set developer to true in config.js. Open the Live Server address ending in **index.html#dev** and reload. This uses separate test progress and a separate photo database. Use the studio to jump to an adventure, unlock badges, see the puzzle, play the recap or test each ending. The T button returns to settings. Reload to return to the studio. Reset test clears only the test save. Restore developer to false before packaging or publishing. The release ZIP reflects the files at the time it was built. Rebuild after changes with package.ps1.

On Windows with Microsoft Edge, run **.\test.ps1** from a PowerShell terminal in game file 3. It serves a temporary page on loopback with a fresh browser profile and simulated input. Look for PASS. Run this before publishing. Also try real multitouch, camera permissions, audio, vibration, airplane-mode relaunch and file saving on your intended phone. Reaction Duel supports two simultaneous holds, A and L on a keyboard, or tap mode.

## Publish to GitHub Pages

1. Extract **One-More-Spin.zip** to an empty folder. Review the extracted files before sharing them. The archive excludes the numbered copies, tests and this guide.
2. Create a GitHub repository. In the repository use **Add file → Upload files**. Drag in the extracted files and assets folder. Commit them. Check that index.html is at the repository root.
3. Under **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, then save. Wait for the site link to appear.
4. Open the HTTPS link in Safari or Chrome on the shared phone. Install to the home screen if desired and open that installation while online. Wait for the game to load, then close it, enable airplane mode and reopen the same installation. Check the wheel and fonts. Go online to refresh after updates.
5. On a computer open **invitation.html**, paste the exact published HTTPS game URL without a hash and click Create card. You can also set invitationURL in config.js before publishing. Download both PNGs or print at 4 × 6 inches using actual size, no margins and no browser headers. Scan the finished card to confirm it opens the right game. Card generation does not verify the destination.
