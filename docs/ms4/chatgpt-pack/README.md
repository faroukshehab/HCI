# ChatGPT participant pack

One message per participant (P00 = pilot, not counted; P01–P10 in the order of the study protocol's table).

Before each session:
1. Start the study servers: `docs/ms4/harness/serve.sh start` (K on http://localhost:8443/, M on http://localhost:8444/).
2. Paste the participant's whole file into a new ChatGPT conversation with browser use enabled.
3. Afterwards, save ChatGPT's final reply as `docs/ms4/study-logs/<P..>-chatgpt.md` (or paste it to Claude).

Each version must run in a new private/incognito window (empty storage), and the questionnaire in its own new private window. `{FORM_LINK}` is replaced with the public Google Form link once the form exists.
