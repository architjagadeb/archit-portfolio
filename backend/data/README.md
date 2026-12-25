# What the chatbot knows

- `Archit Jagadeb Resume.pdf`: the résumé. Replace it with a new file of the exact same name.
- `about.md`: short facts that are not on the résumé, such as contact details and newer projects.

Both are read once when the server starts. Keep `about.md` short: it is sent with every
question, and Groq limits how much text can be sent per minute.
