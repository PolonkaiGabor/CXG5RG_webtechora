$(document).ready(function () {

    $("#sortableList").sortable();

    $("#dragBox").draggable();

    $("#btnHozzaad").on("click", function () {
        const szoveg = $("#ujElemInput").val().trim();
        if (szoveg !== "") {
            const ujLi = $('<li class="ui-state-default"></li>').text(szoveg);
            $("#sortableList").append(ujLi);
            ujLi.effect("highlight", { color: "#ffeeba" }, 800);
            $("#ujElemInput").val("");
        }
    });

    $("#btnKozepre").on("click", function () {
        $("#dragBox")
            .position({
                my: "right center",
                at: "right-20 center",
                of: "#feladat1"
            })
            .effect("bounce", { times: 3 }, 500);
    });


    $("#accordion").accordion({
        collapsible: true,
        heightStyle: "content"
    });

    $("#hatarido").datepicker({
        dateFormat: "yy.mm.dd."
    });

    $("#btnMegerosit").on("click", function () {
        const datum = $("#hatarido").val() || "nincs kiválasztva";
        $("#dialogSzoveg").text("A rögzített határidő: " + datum);
        $("#visszajelzesDialog").dialog({
            modal: true,
            buttons: {
                Rendben: function () {
                    $(this).dialog("close");
                }
            }
        });
    });
});