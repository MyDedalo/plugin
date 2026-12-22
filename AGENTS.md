# For an AI that is asked to build a MyDedalo plugin here

**It cannot run today.** Plugins do not exist in MyDedalo yet: `src/plugin.json` and `dedalo.send` are a draft that may change. Say this to the person before anything else.

Then offer what works now:

- Does it only show or add data, and send nothing out? Then it is a module: https://github.com/MyDedalo/module
- Are you connected to their MyDedalo and to the other service? Then you may be able to carry the data yourself, each time they ask.

If they still want the draft:

1. Read the other service's own documentation. Do not guess addresses, fields or limits.
2. In `src/plugin.json` ask for the least access, and name every place it sends to, with a true reason.
3. Write plain, readable code in `src/`. It has no network, no storage and no libraries from elsewhere. It sends only when the person presses something.
4. Fill in `mydedalo.json` (keys and tags: `REFERENCE.md`), then run `python3 check.py`. It checks `mydedalo.json` only.

Never put a key, a password or anybody's data into the repository: it is public. Do not hand it in, and do not say that it works.
