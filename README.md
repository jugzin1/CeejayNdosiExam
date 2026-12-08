# CeejayExam: Playwright Web and API automation

Automated tests for the [Ndosi Test Automation](https://ndosisimplifiedautomation.vercel.app/) site, built with **Playwright + TypeScript** using the page object model.

The project automate the same scenario:

1. Register a new user in the **Do Not Use** group, with details that are unique on every run
2. Use an admin user to **approve** the new user
3. Use an admin user to make the new user an **admin**
4. **Log in** with the new user
5. **Verify** the new user is logged in
6. **Verify** the new user has the **admin** role

| Folder | What it tests |
| --- | --- |
| `web/` | The website, through the browser |
