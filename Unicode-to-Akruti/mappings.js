// Unicode to Akruti Odia Converter Mappings
// Contains all character and conjunct mappings for Unicode Odia to Akruti ASCII conversion

// Basic character mappings (Unicode -> Akruti) - EXACT from original
export const unicodeToAkrutiCharMap = [
    "\u0964", "ö", // \u0964 Devanagari Danda with Odia purnachheda
    "।", "ö", // purnacheda
    "୍ମ" , "à" ,// ma phala
    "୍ମୃ" , "á" ,// (halanta)m-Rû
    "୍ର" , "â" ,// ra
    "୍ର" , "ã" ,// reph
    "୍ଲ" , "ä" ,// la phala
    "୍ଳ" , "æ" ,// halanta-La
    "୍ସ" , "è" ,// halanta-sa
    "୍ଯ" , "ý",// ja phala
    "୍ଯ" , "¥",// ja phala
    "ିଁ" , "ó",// i kara
    "ୱ", "Iß" ,//wa
    "ଡ଼" , "Wÿ" ,// Da with bindu
    "ଢ଼" , "Xÿ" ,// Dha with bindu
    "ଥି" , "[ô" ,// thi
    "ଧି" , "]ô" ,// dhi 
    "ଖି" , "Lô" ,// khi
    "ତ୍ମ" , "cô",// tma
    "ତ୍ପ" , "_ô",// tma
    "ା" , "û" ,// aa kara
    "ି" , "ò" ,// i kara
    "ୀ" , "ú" ,// dirgha i kara
    "ୁ" , "ê" ,// u kara
    "ୁ" , "ë" ,// u kara
    "ୂ" , "ì" ,// dirgha i kara
    "ୂ" , "í" ,// dirgha u kara
    "ୃ" , "é" ,// ru kara
    "ଁ" , "ñ",// chandrabindu
    "ଂ" , "õ",// anuswara
    "ଃ" , "ü",// bisarga
    "୍" , "þ",//halanta
    "୍‌" , "¨",// halanta with zero width non-joiner
    "¨", "୍‍" , // halanta with zero width joiner
    "୧" , "1" ,// Numeric 1
    "୨" , "2" ,// Numeric 2
    "୩" , "3" ,// Numeric 3
    "୪" , "4" ,// Numeric 4
    "୫" , "5" ,// Numeric 5
    "୬" , "6" ,// Numeric 6
    "୭" , "7" ,// Numeric 7
    "୮" , "8",// Numeric 8
    "୯" , "9" ,// Numeric 9
    "୦" , "0" ,// Numeric 10
    "୰" , "#" ,// late
    "ଽ" , "$" , 
    "ଌ" , "&" ,// lu
    "୍ରୁ" , "î" ,// halanta-r-u
    "୍ରୂ" , "ï" ,// halanta-r-dirgha u
    "୍କ" , "Ñ" ,// halanta-k
    "୍ଖ" , "Ò" ,// halanta-kh
    "୍ଗ" , "Ó" ,// halanta-g
    "୍ଚ" , "Ô" ,// halanta-c
    "୍ଜ" , "Õ" ,// halanta-j
    "୍ଟ" , "Ö" ,// halanta-T
    "୍ଠ" , "×" ,// halanta-Th
    "୍ଡ" , "Ø" ,// halanta-D
    "୍ଣ" , "Ù" ,// halanta-N
    "୍ଥ" , "Ú" ,// halanta-th
    "୍ଧ" , "Û" ,// halanta-dh
    "୍ନ" , "Ü" ,// halanta-n
    "୍ପ" , "Ý" ,// halanta-p
    "୍ଫ" , "Þ" ,// halanta-ph
    "୍ୱ" , "ß" ,// halanta-b  
    "ଆ" , "@û" ,// aa
    "ଅ" , "@" ,// a
    "ଇ" , "A" ,// i
    "ଈ" , "B" ,// dirgha i
    "ଉ" , "C" ,// u
    "ଊ" , "D" ,// dirgha u
    "ଋ" , "E" ,// R
    "ୠ" , "F" ,// RR
    "ଏ" , "G" ,// e
    "ଐ" , "H" ,// ai
    "ଐ", "Gø",// ai
    "ଓ" , "I" ,// o
    "ଔ" , "J" ,// au 
    "କ" , "K" ,// k
    "ଖ" , "L" ,// kh
    "ଗ" , "M" ,// g
    "ଘ" , "N" ,// gh
    "ଙ" , "O" ,
    "ଚ",  "P" ,// c
    "ଛ", "Q" ,// ch
    "ଜ", "R" ,// j
    "ଝ", "S" ,// jh
    "ଞ", "T" ,// Nya
    "ଟ" , "U",// T
    "ଠ" , "V",// Th
    "ଡ" , "W",// D
    "ଢ" , "X",// Dh
    "ଣ" , "Y",// N
    "ତ" , "Z" ,// t
    "ଥ" , "[" ,// th
    "ଦ" , "\\" ,// d
    "ଧ" , "]" ,// dh
    "ନ" , "^",// n
    "ଯ" , "~" ,// y
    "ପ", "_" ,// p
    "ଫ", "`" ,// ph
    "ବ", "a" ,// b
    "ଭ", "b" ,// bh
    "ମ", "c" ,// m
    "ୟ" , "d" ,// y
    "ର" , "e" ,// r
    "ଲ" , "f" ,// l
    "ଶ" , "g" ,// S (talabya sa)
    "ଷ" , "h" ,// sh (murdhanya sa)
    "ସ" , "i" ,// s
    "ହ" , "j" ,// h
    "ଳ" , "k" ,// L
];

// Yuktakshar (conjunct) mappings - EXACT from original
export const yuktakshar = {
        "^þù" : "ù^þ",  // ନ୍େ to ନେ୍ (for ସନ୍ଦେହ, ପିନ୍ଧେ etc )
        "WþW" : "WØ", // dda ଡ୍ଡ
        "þIß" : "ß" , // dwa
        "^þ[" : "^Ú" , // ntha
        "WþM" :  "WÓ",  //ଡ୍ଗ
        "\u005cþM" : "\u005cÓ", //ଦ୍ଗ
        "RðþR" : "{ð" ,  // ର୍ଜ୍ଜ
        "PðþQ" : "zð",  // ର୍ଚ୍ଛ 
        "YðþY" : "‰ð",  // ର୍ଣ୍ଣ	
        "ZþK" :  "}", //  ତ୍କ	
        "aþa" : "±",   // ବ୍ବ	
        "fþ`" : "fÞ",  // ଲ୍ଫ	
        "oâ" : "KÖâ", // କ୍ଟ୍ର	
        "KþhþY" : "Ð", // କ୍ଷ୍ଣ	
        "KþK" : "KÑ"  , //  କ୍କ	
        "ZðþZ" : "ð",   //ର୍ତ୍ତ
        "iþ[" : "iÚ",  // ସ୍ଥ	
        "\u005cþù\u005c" : "ùŸ", // ଦ୍ଦେ
        "\u005cðþ\u005c" : "Ÿð",  // ର୍ଦ୍ଦ	escaped backslash with unicode 005c
        "\u005cðþù\u005c" : "ùŸð" ,  // ର୍ଦ୍ଦେ
        "iþ[ý" : "iÚý" , // ସ୍ଥ୍ୟ	
        "^þ¤" :  "§ý",  // ନ୍ଧ୍ୟ	
        "PðþP" : "yð", //  ର୍ଚ୍ଚ	
        "\u005cðþ]" : "¡ð"  , //  ର୍ଦ୍ଧ	escaped backslash with unicode 005c
        "iþ[" : "iÚ" , // ସ୍ଥ
        "aþR" : "aÔ", // ବ୍ଜ
        "fþ_" : "fÝ", // ଲ୍ପ
        "YþU" : "<" ,   // ଣ୍ଟ
        "UþU" : "…" ,   // ଟ୍ଟ
        "cþ_": "µ",     //mpa // Note.. ମ୍ପ in Akruti is 00B5 (µ) and not 03BC (μ)
        "cþ`": "¶",     //mpha
        "YþY": "‰" ,    // NN
        "YþW": "Š",     // ND
        "YþV" : "Œ" ,   // NTh
        "Zà" : "™" ,    // tm
        "_ô" : "š" ,    // tp
        "ZèÜ" : "œ",    // t-s-n        check
        "Zè" : "›" ,    // ts
        "\\þ\\" : "Ÿ",  // d-dh
        "RþR" : "{",    // jj
        "RþS" : "|",    // j-jh
        "\\þ]" : "¡" ,  // d-dh
        "¡ô": "¡ò",     //ddhi
        "\\þN" : "¢" ,   // d-gh
        "]ý" : "¤" ,    // dhya
        "^þ\\" : "¦" ,  // nd
        "^þ]" : "§" ,   // ndh
        "ZþZ" : "©" ,   // tt
        "^þZ" : "«" ,   // nt
        "«â" : "ª" ,    // ntr (jantra)
        "TþR" : "¬" ,   // nj
        "TþS" : "ƒ" ,   // njh
        "_þ_" : "®" ,   // pp
        "_þZ" : "¯" ,   // pt
        "_è" : "°",     // ps
        "aþ\\" : "±" ,  // bd          
        "aþ]" : "²" ,   // bdh
        "cþa" : "´" ,   // mb
        "cþb" : "¸" ,   // mbh
        "cà" : "¹" ,    // mm
        "fþK" : "º" ,   // lk
        "fþM" : "»" ,   // lg
        "gþQ" : "¼" ,   // Nch
        "gþP" : "½" ,   // S-ch (talabya sa - ca)
        "hþY" : "¾" ,   // sh-N (murdhanya sa - Na)
        "hþ_" : "¿" ,   // sh-p (murdhanya sa - pa)
        "hþ`" : "À" ,   // sh-ph (murdhanya sa - pha)
        "hþU" : "Á" ,   // sh-T (murdhanya sa - Ta)
        "hþV" : "Â" ,   // sh-Th (murdhanya sa - Tha)
        "hþK" : "Ã" ,   // sh-k (murdhanya sa - ka)
        "iþK" : "Ä" ,   // s-k
        "iþL" : "Å" ,   // sh-kh
        "iþ_" : "Æ" ,   // sp
        "iþ`" : "Ç" ,   // sph
        "iþZâ" : "È" ,  // str
        "iþZ" : "É" ,   // st
        "iç" : "Ê" ,    // sb
        "kþK" : "Ë" ,   // lk
        "kþ_" : "Ì" ,   // Lp
        "kþ`" : "Í" ,   // Lph
        "Zþ[" : "Î" ,   // t-th
        "kæ" : "Ï" ,    // L-L
        "KþZ" : "q",    //kt,
        "lþY" : "Ð" ,   // khya-N
        "þ^" : "Ü",      //nha
        "gþP" : "½",     //scha
        "PþQ" : "z",     //cchu
        "OþM" : "w",     //nga
        "Kþh" : "l",     //ksh
        "OþK" : "u",     //nka
        "OþL" : "v",     //nkha
        "OþN" : "x",    //ngha
        "YþX" : "‹",    //ndh
        "PþP" : "y",    //ccha
        "RþT" : "m",     //ngya
        "\\þb" : "n",    //dbh
        "KþU" : "o",    //kT
        "KþUâ" : "p",   //kTr
        "Kè" : "r",     //ska
        "Mþ\\" : "s",   //gda
        "Mþ]" : "t",    //gdha
        "TþP" : "*",    //ncha
        "TþQ" : "‚",    // nchha ଞ୍ଛ
        "ñò": "ó",      //chandrabindu
        "eþ[ò" : "[ôð", // ଆର୍ଥିକ
        "eþ]ò" : "]ôð", // ବର୍ଧିତ // no such word, can be ignored
};
