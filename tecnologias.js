function primerRespuesta() {
    let area = document.getElementById("area").value;
    let p2 = document.getElementById("preguntaFrontEnd");
    let p3 = document.getElementById("preguntaBackEnd");
    let p4 = document.getElementById("preguntaEspecializacion");
    let p5 = document.getElementById("preguntaOtrasTecnologias");
    let p6 = document.getElementById("button");

    // Escondo todo al inicio
    p2.style.display = "none";
    p3.style.display = "none";
    p4.style.display = "none";
    p5.style.display = "none";
    p6.style.display = "none";

    // Pregunta 1.
    if (area === "1") { // Back-end
        p3.style.display = "block";
    } else if (area === "2") { // Front-end
        p2.style.display = "block";
    }
}
    // Pregunta 2.
function segundaRespuesta() {
    let front = document.getElementById("front").value;
    let back = document.getElementById("back").value;
    let p4 = document.getElementById("preguntaEspecializacion");

    if (front === "4" || front === "5" || back === "7" || back === "8") {
        p4.style.display = "block";
    }
}
// Pregunta 3.
function terceraRespuesta() {
    let enfoque = document.getElementById("especializacion").value;

    let p5 = document.getElementById("preguntaOtrasTecnologias");
    let p6 = document.getElementById("button");

    if (enfoque === "10" || enfoque === "11") {
        p5.style.display = "block";
        p6.style.display = "block";
    }
}

//Boton y mensaje final
    const miBoton = document.getElementById('miBoton');

miBoton.addEventListener('click', function() {
    // 1. Área principal
    let area = document.getElementById("area").value;
    let mensaje1 = "";
    if (area === "1") mensaje1 = "Back-end";
    else if (area === "2") mensaje1 = "Front-end";

    // 2. Tecnología específica
    let front = document.getElementById("front").value;
    let back = document.getElementById("back").value;
    let mensaje2 = "";

    if (front === "4") mensaje2 = "React";
    else if (front === "5") mensaje2 = "Vue";
    else if (back === "7") mensaje2 = "C#";
    else if (back === "8") mensaje2 = "Java";

    // 3. Especialización o Fullstack
    let enfoque = document.getElementById("especializacion").value;
    let mensaje3 = "";
    if (enfoque === "10") mensaje3 = "Especializado";
    else if (enfoque === "11") mensaje3 = "Fullstack";

    /// 4. Otras tecnologías
    let otras = document.getElementById("texto").value;

    alert(`Quieres orientarte a ${mensaje1}, aprender ${mensaje2} y querés ser ${mensaje3}, y ademas quieres aprender ${otras} sigue así!`);
});
