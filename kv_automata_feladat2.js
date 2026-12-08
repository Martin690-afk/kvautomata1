//2. feladat: Okos kávéautomata méretválasztással és fizetéssel (Önálló feladat)
//Feladatleírás:
//
//Fejleszd tovább az előző feladat kávéautomatáját önállóan (kódsablon nélkül)! Az új verzióban a gép már nem azonnal írja ki az árat, hanem egy változóban számolja ki a végösszeget a választott méret alapján, majd ellenőrzi, hogy van-e elég pénz a felhasználó egyenlegén.
//
//Követelmények:
//
//Változók létrehozása: Hozz létre négy változót:
//
//italKod (pl. "K2")
//
//meret (pl. "L")
//
//egyenleg (pl. 1000)
//
//ar (kezdőértéke legyen 0)
//
//Alapár meghatározása (1. switch):
//
//Vizsgáld meg az italKod értékét:
//
//"K1": írja ki, hogy "Választott ital: Espresso", és állítsa az ar változót 450-re.
//
//"K2": írja ki, hogy "Választott ital: Cappuccino", és állítsa az ar változót 650-re.
//
//"T1": írja ki, hogy "Választott ital: Zöld tea", és állítsa az ar változót 400-ra.
//
//default: írja ki, hogy "Érvénytelen italkód!" (az ar maradjon 0).
//
//Méret felár számítása összevont case ágakkal (2. switch):
//
//Csak akkor fusson le (egy if (ar > 0) feltételen belül), ha érvényes italt választottak. Vizsgáld meg a meret változót összevont (egymás alá írt, break nélküli) case ágakkal:
//
//"S" vagy "kicsi": nincs felár (0 Ft), csak lépjen ki break-kel.
//
//"M" vagy "kozepes": növeld az ar értékét 150-nel (+= operátorral).
//
//"L" vagy "nagy": növeld az ar értékét 300-zal (+= operátorral).
//
//default: írja ki a konzolra: "Ismeretlen méret, alapértelmezett (S) mérettel számolunk."
//
//Fizetés ellenőrzése (if ... else):
//
//Írd ki a konzolra a teljes fizetendő összeget, majd hasonlítsd össze az egyenleg és az ar változót:
//
//Ha az egyenleg eléri vagy meghaladja az árat, vond le az árat az egyenlegből (-= operátorral), és írd ki a megmaradt egyenleget.
//
//Ellenkező esetben írd ki, hogy "Nincs elég egyenleged!", és jelenítsd meg, mennyi pénz hiányzik még (ar - egyenleg).


let italKod = "K2";
let meret = "L";
let egyenleg = 1000;
let ar = 0;


switch (italKod) {
    case "K1":
        console.log("Választott ital: Espresso");
        ar = 450;
        break;

    case "K2":
        console.log("Választott ital: Cappuccino");
        ar = 650;
        break;

    case "T1":
        console.log("Választott ital: Zöld tea");
        ar = 400;
        break;

    default:
        console.log("Érvénytelen italkód!");
        break;
}

if (ar > 0) {
    switch (meret) {
        case "S":
        case "kicsi":
        
            break;

        case "M":
        case "kozepes":
            ar += 150;
            break;

        case "L":
        case "nagy":
            ar += 300;
            break;

        default:
            console.log("Ismeretlen méret, alapértelmezett (S) mérettel számolunk.");
            break;
    }

    
    console.log("Teljes fizetendő összeg: " + ar + " Ft");

    if (egyenleg >= ar) {
        egyenleg -= ar;
        console.log("Sikeres fizetés!");
        console.log("Megmaradt egyenleg: " + egyenleg + " Ft");
    } else {
        console.log("Nincs elég egyenleged!");
        console.log("Hiányzó összeg: " + (ar - egyenleg) + " Ft");
    }
}

