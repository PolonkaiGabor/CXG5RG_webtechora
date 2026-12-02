$(document).ready(function () {
    $("#btnAnimacio").on("click", function () {
        $("#doboz")
            .stop(true, true)
            .animate({ left: "300px", opacity: 0.85 }, 600)
            .animate({ top: "160px", width: "280px" }, 600)
            .animate({ left: "0px", opacity: 1 }, 600)
            .animate({ top: "0px", width: "240px" }, 600);
    });

    $("#btnToggle").on("click", function () {
        $("#doboz").slideToggle(400);
    });
});