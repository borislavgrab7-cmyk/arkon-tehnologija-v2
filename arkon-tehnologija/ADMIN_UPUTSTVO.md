# Kako uključiti tajni Admin panel (Decap CMS) — 2 minuta posla

Sajt je već potpuno pripremljen za besplatno dodavanje i izmenu projekata bez koda.

## Kako se otvara Admin panel na sajtu
1. Otvori sekciju **PROJEKTI** (mora biti aktivna sekcija Projekti).
2. Skroluj skroz dole levo do teksta **`© 2026 ARKON TEHNOLOGIJA`**.
3. Klikni na taj tekst **5 puta brzo zaredom** — otvara se `/admin` login ekran.

## Kako ga aktivirati uživo (besplatno preko Netlify-a)
1. Idi na https://app.netlify.com i uloguj se sa svojim GitHub nalogom.
2. Klikni **Add new site → Import an existing project → GitHub** i izaberi repozitorijum **`arkon-tehnologija`** (izaberi granu `main` ili `v2-animacije`, i proveri da u `admin/config.yml` piše isti naziv grane).
3. Kada se sajt objavi, idi u **Site configuration → Identity → Enable Identity**.
4. Skroluj malo niže na istoj stranici do **Services → Git Gateway** i klikni **Enable Git Gateway**.
5. Pod **Identity → Registration preferences** izaberi **Invite only** (da niko sa strane ne može da se registruje), pa klikni **Invite users** i upiši email arhitekte (`ranko.ivanovic83@gmail.com`).

Arhitekta dobija email, postavi svoju lozinku i od tog trenutka može sam preko 5 klikova na `© 2026 ARKON TEHNOLOGIJA` da dodaje nove projekte i slike!
