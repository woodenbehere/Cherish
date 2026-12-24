---
title: The PIN lock
summary: Hashing the PIN, setting and removing it, the keypad, checking a PIN, and locking.
shots: 390-light-4-pin
---
What the PIN does and doesn't protect is in [[pin-themes-offline|PIN, themes and offline]].

@@ ^
**`hashPin(pin)`**: SHA-256 of `'cherish:' + pin`, as hex, using the browser's built-in `crypto.subtle`. That's only available on a secure (https) page, which GitHub Pages is; elsewhere it falls back to a simple non-cryptographic hash (djb2) so the lock still works. The `'cherish:'` prefix is the same for everyone, so it doesn't make the hash harder to guess.

@@ "$('#pinSet').onclick = () => {"
**Set PIN / Change PIN** opens the sheet with both boxes empty and puts the cursor in the first.

@@ "$('#pinCancel').onclick = () => $('#pinModal').classList.rem"
**Cancel** closes it.

@@ "$('#pinSave').onclick = async () => {"
**Save PIN**: exactly four digits, typed the same twice; then the hash is saved. Changing a PIN doesn't ask for the old one: whoever has the app open is already in.

@@ "$('#pinRemove').onclick = () => {"
**Remove PIN** asks, then clears it.

@@ "$('#iosClose').onclick = () => $('#iosModal').classList.remo"
**Got it** closes the iPhone install steps (they're opened from [[app/0260-install-offline.js]]; this line is here because it was here in the original script).

@@ entry
The keypad's state: the digits typed so far, wrong tries in a row, until when the keypad is locked out, whether the app is unlocked, and whether a check is in progress (so a fast fifth tap can't start a second one).

@@ buildPad
**`buildPad()`**: the 1–9, blank, 0, ⌫ keypad, built once at start-up.

@@ paintDots
**`paintDots()`**: fills one of the four dots per digit typed.

@@ press
**`press(key)`**: ignored during a lock-out or a check. ⌫ removes a digit; a digit is added up to four. At four, the hash is compared:

- **Right**: unlock, hide the lock screen, reset the message, and show the session-day notification if due.
- **Wrong**: the dots shake for 0.4 s and empty, and the message says to try again. The fifth wrong try in a row locks the keypad for 30 seconds.

The count of wrong tries lives only in memory, so reopening the app starts it again.

@@ "document.addEventListener('keydown', e => {"
On a computer, the number keys and Backspace work the keypad while it's showing.

@@ "$('#forgotBtn').onclick = () => {"
**Forgot PIN?**: the only way back in is to erase everything (after a warning that says so); a backup can be restored afterwards.

@@ lockIfNeeded
**`lockIfNeeded()`**: with a PIN set, clear any digits and show the lock screen; without one, mark the app unlocked.
