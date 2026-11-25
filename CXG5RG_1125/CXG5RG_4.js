$(document).ready(function () {
    $("#pElrejt").click(function () {
        $("p").hide();
    });

    $("#pMegjelenit").click(function () {
        $("p").show();
    });

    $("#pKapcsol").click(function () {
        $("p").toggle();
    });

    $("#op01").click(function () {
        $("#urlap").fadeTo("fast", 0.1);
    });

    $("#op05").click(function () {
        $("#urlap").fadeTo("fast", 0.5);
    });

    $("#op08").click(function () {
        $("#urlap").fadeTo("fast", 0.8);
    });

    $("#fElrejt").click(function () {
        $("#urlap").hide();
    });

    $("#fMegjelenit").click(function () {
        $("#urlap").show();
    });

    $("#fKapcsol").click(function () {
        $("#urlap").toggle();
    });

    $("#urlap").submit(function (e) {
        e.preventDefault();
    });
});