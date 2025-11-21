$(document).ready(function(){
     
    $('#lista li').css('color','pink')

    $('#lista').append('<li>Elemento agregado desde JavaScript</li>')

        $("#btn-toggle").click(function () {
        const lista = $("#lista");
       
        if (lista.is(":visible")) {
            lista.hide();
            $(this).text("Mostrar lista");
        }
        else {
            lista.show();
            $(this).text("Ocultar lista");
        }
    });
 
})
// Activar plugin Tooltip
$(function () {
  $('[data-toggle="tooltip"]').tooltip()
})