# Iskolai informatikai hibajegykezelő

Egyszerű webes hibajegykezelő iskolai gépek, hálózat és szoftverek hibáinak bejelentéséhez és nyomon követéséhez.

## Mit tud az oldal?
- **Hibajegyek listázása:** betölti és táblázatban mutatja a bejelentett hibajegyeket (azonosító, helyszín, kategória, leírás, állapot).
- **Szűrés állapot szerint:** az állapotválasztóval szűrhető, hogy minden jegy, vagy csak az `UJ`, `FOLYAMATBAN`, illetve `MEGOLDVA` állapotúak látszódjanak.
- **Állapot léptetése:** a soron lévő gombbal a következő állapotba lehet léptetni a hibajegyet.
- **Új hiba felvétele:** külön űrlapon lehet új hibát beküldeni helyszínnel, kategóriával és leírással.

## Hogyan működik?
- **Backend:** Java Spring Boot REST API kezeli a hibajegyek lekérdezését, létrehozását és állapotváltását.
- **Frontend:** HTML, CSS és JavaScript (`fetch()` hívásokkal) jeleníti meg az adatokat és küldi a kéréseket a szervernek.

## Indítás
1. Indítsd el a Spring Boot alkalmazást (IDE-ből vagy `java -jar ...` paranccsal).
2. Nyisd meg a felületet a böngészőben (`http://localhost:8080/...` vagy a statikus fájl elérési útján).
