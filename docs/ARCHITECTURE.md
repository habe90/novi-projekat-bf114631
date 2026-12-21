# OctaCloude — arhitektura temelja

## Granice sistema
Next.js App Router pruža javni UI, serverske akcije i zaštićeni UI. PostgreSQL je izvor istine za identitet, tenant članstva, sesije, kvote i audit. Privatni S3 je isključivo za sadržaj objekata; browser nikad ne dobija trajne ključeve. Mail servis šalje jednokratne verifikacijske i reset poveznice.

## Tenant i dozvole
Svaki tenant je Workspace. Svaki podatak poslovnog domena mora nositi workspaceId, a svaki serverski upit prvo mora potvrditi Membership i potrebnu ulogu. OWNER upravlja vlasništvom, ADMIN članovima, MEMBER sadržajem. UI nije sigurnosna granica.

## Tok autentikacije
Lozinke se obrađuju Argon2id algoritmom. Nasumični session token postoji samo u HttpOnly/Secure/SameSite kolačiću; baza čuva SHA-256 sažetak i istek. Registracija atomski kreira korisnika, lični workspace, OWNER članstvo i audit zapis.

## Prijetnje i kontrole
- Krađa vjerodajnica: Argon2id, generičke greške, planirano ograničenje pokušaja.
- Krađa sesije: nasumični token, HttpOnly, Secure, SameSite, opoziv odjavom.
- IDOR/tenant bijeg: server-side membership provjera na svakom resursu.
- CSRF: SameSite i Server Actions origin provjere; osjetljive radnje dodatno potvrditi.
- Upload napadi: rezervacija kvote, server-side HEAD provjera, karantin i skeniranje prije finalizacije.
- Audit integritet: append-only zapisi, bez tajni i osjetljivog sadržaja u metadata polju.

## Budući upload tok
Transakcijska rezervacija kvote → kratkotrajni pre-signed PUT → server provjerava objekt → skeniranje → idempotentna finalizacija i audit. Zaključavanje reda workspacea sprečava paralelno prekoračenje kvote. Napuštene rezervacije čisti periodični posao.

## Operacije
Produkcija: Ubuntu LTS, kontejnerski deploy iza TLS reverse proxyja, upravljani PostgreSQL ili zaseban volumen, privatni S3, centralizovani logovi i monitoring. Šifrirani backup baze i verzionisani object storage moraju imati redovne restore probe. Tajne su samo env varijable. Sigurnosne nadogradnje prolaze staging, migraciju i rollback plan.

## Trenutni opseg
Implementirani su schema/migracija, registracija, prijava, odjava, server session, automatski lični workspace i osnovni zaštićeni ekran. Email slanje/verifikacija i reset modeli su pripremljeni, ali tokovi još nisu uključeni; rate limiting, integracijski testovi, upload, dijeljenje, billing i administracija ostaju nakon revizije.
