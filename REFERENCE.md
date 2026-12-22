# Reference

## mydedalo.json

| Key | What it is |
|---|---|
| `kind` | `connector`, `module`, `plugin` or `theme` |
| `name` | 2 to 40 small letters, digits and hyphens. It stays the same for good |
| `title`, `author`, `licence` | What people see. At most 60, 60 and 40 characters |
| `description` | At most 200 characters |
| `version` | Three numbers. Every new version needs a higher one |
| `tags` | 1 to 5 from the list |
| `main` | A module: its `.json` file, or a folder with `module.json`, `index.html` and its scripts. A theme: its `.json` file. A connector or plugin: its file or folder |
| `icon` | Optional: a square PNG or JPEG of at most 100 kB, or the name of one of our own icons |
| `screenshots` | Optional: at most 5 PNG or JPEG pictures of at most 500 kB each |
| `min_app`, `changes` | Optional: the oldest MyDedalo it works with, and what is new (500 characters) |
| `access`, `needs`, `sends_out` | Connectors only: what it adds (`{"workout": "add"}`), what one needs for it, and what it sends to whom |

**The tags there are:** `health`, `training`, `food`, `sleep`, `mind`, `money`, `tasks`, `habits`, `notes`, `calendar`, `reading`, `learning`, `home`, `travel`, `data-in`, `charts`, `timer`, `look`, `dark`, `light`.
