
(function () {
    const gabarito = {
        q1: "b",
        q2: "b",
        q3: "c",
        q4: "d",
        q5: "b",
        q6: "c",
        q7: "d",
        q8: "b",
        q9: "d",
        q10: "c"
    };

    const form = document.getElementById("form-quiz-matematica");
    const resultadoEl = document.getElementById("resultado-quiz");
    const btnLimpar = document.getElementById("btn-limpar-quiz");

    if (!form || !resultadoEl || !btnLimpar) return;

    function limparDestaques() {
        document.querySelectorAll(".alternativa-label").forEach((label) => {
            label.classList.remove("correta", "incorreta");
        });
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        limparDestaques();

        let acertos = 0;
        let respondidas = 0;

        Object.keys(gabarito).forEach((questao) => {
            const corretaVal = gabarito[questao];

            const marcada = form.querySelector(
                `input[name="${questao}"]:checked`
            );

            const labelCorreta = form
                .querySelector(`input[name="${questao}"][value="${corretaVal}"]`)
                ?.closest(".alternativa-label");

            if (marcada) {
                respondidas++;

                const labelMarcada = marcada.closest(".alternativa-label");

                if (marcada.value === corretaVal) {
                    acertos++;
                    labelMarcada.classList.add("correta");
                } else {
                    labelMarcada.classList.add("incorreta");

                    if (labelCorreta) {
                        labelCorreta.classList.add("correta");
                    }
                }
            } else if (labelCorreta) {
                labelCorreta.classList.add("correta");
            }
        });

        let comentario = "";

        if (acertos >= 9) {
            comentario = "Excelente! Seu raciocínio matemático está muito afiado.";
        } else if (acertos >= 6) {
            comentario = "Bom trabalho! Revise as questões marcadas em vermelho e continue praticando.";
        } else {
            comentario = "Ótimo começo! Continue praticando para melhorar seus resultados.";
        }

        const avisoFaltantes = respondidas < 10
            ? `<p>Você respondeu ${respondidas} de 10 perguntas. As respostas corretas foram destacadas em verde.</p>`
            : "";

        resultadoEl.innerHTML = `
            <p>
                <strong>Pontuação: ${acertos} / 10</strong> — ${comentario}
            </p>
            ${avisoFaltantes}
        `;

        resultadoEl.style.display = "block";
    });

    btnLimpar.addEventListener("click", function () {
        form.reset();

        limparDestaques();

        resultadoEl.style.display = "none";
        resultadoEl.textContent = "";
    });

})();
