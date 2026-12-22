# A plugin for MyDedalo: not usable yet

> **Plugins do not exist in MyDedalo yet.** This repository shows the frame we propose. It is a draft: it is not decided, and it may change.
> Nothing you build from it can be installed today, so please do not hand one in yet. Today you can build
> [a module](https://github.com/MyDedalo/module) or [a theme](https://github.com/MyDedalo/theme).

A plugin would add a feature that sends something to another service, such as putting a task on a list elsewhere. That is what makes it different
from a module, which can send nothing out.

## The idea

- A plugin is a small web page with code, shut in like a module with code: it reaches no network by itself.
- It names every place it sends to. A person sees the list, and what the plugin may read, and says yes or no.
- To send something, it asks MyDedalo, which sends it to one of these places and nowhere else. Keys stay with MyDedalo; the code never sees them.
- Everything that was sent can be looked at afterwards.
- One can be installed only after one of us has read all of its code.

**What this cannot do:** once something was sent, it is with the other service, under that service's rules. So the first question about a plugin is always
who gets the data.

| File | What it holds |
|---|---|
| `mydedalo.json` | What it is |
| `src/plugin.json` | The draft: what it may read, and the only places it may send to |
| `src/index.html`, `src/app.js` | The page. `dedalo.send` in it does not exist yet |

`api.example.com` is not a real service. The example shows the shape only.

## What you can do now

- Tell us what you would build, and which service it would talk to: [open an issue](https://github.com/MyDedalo/plugin/issues/new/choose).
- See whether your AI can do it today: one that is connected to MyDedalo and to the other service can carry things from one to the other.

`python3 check.py` checks `mydedalo.json`, as for every add-on. It does not look into `src/`, because nothing is decided there.

If you want to work on the draft in a repository of your own:

You need a free GitHub account.

1. At the top of this page choose **Use this template**, then **Create a new repository**.
2. Give it a name, choose **Public**, and create it.

You can do this as often as you like: one repository for each add-on.

**If you use Fork instead**, that works too, but GitHub allows only one fork for each account, and it switches two things off in
a fork. Turn them on: **Actions**, then the button that enables workflows; and **Settings**, **General**, **Features**, then
**Issues**, so that people can report problems.

## What we would look at in a safety check

- Every line of code. It must be readable: nothing packed, nothing made at run time.
- It sends only what the person chose to send, only to the places it names, and these belong to the service they name.
- It reads no more than it needs.
- The other service says what it does with the data.

## Licence

MIT, see [LICENSE](LICENSE): everybody may use and change it, also what you make from it. You may choose another licence for your own work.
Then change `licence` in `mydedalo.json`, add its text, and keep our notice for the parts that came from here.
