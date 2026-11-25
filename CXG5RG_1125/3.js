$(document).ready(function () {
    // 1. Fejléc szövegéről elhúzott egér esetén információs ablak
    $("#fejlec").mouseleave(function () {
        alert("Elhúztad az egeret a fejléc szövegéről!");
    });

    // 2. Első bekezdésben lévő "Kattints ide" kattintásra elrejti az 1. bekezdést
    $("#katt1").click(function () {
        $("#p1").hide();
    });

    // 3. Második bekezdésben lévő "Kattints ide duplán" dupla kattintásra elrejti a 2. bekezdést
    $("#katt2").dblclick(function () {
        $("#p2").hide();
    });

    // 4. Jelentkezés gomb fölé állva információs ablak jelenik meg
    $("#jelentkezesBtn").mouseenter(function () {
        alert("Információs ablak: A Jelentkezés gomb fölé vitted a kurzort!");
    });

    // 5. Beviteli mezőn fel/lefelé mozgatva az egeret a keret színe megváltozik
    $("input").hover(
        function () {
            $(this).css("border-color", "#1a73e8");
        },
        function () {
            $(this).css("border-color", "#d93025");
        }
    );

    // 6. Beviteli mezőn belül kattintva (fókusz) kitölti egy háttérszínnel
    $("input").focus(function () {
        $(this).css("background-color", "#fff8c5");
    });

    $("input").blur(function () {
        $(this).css("background-color", "#ffffff");
    });
});