
    function sim() {
        alert("Você aceitou namorar comigo! :)");
        // redireciona para um URL após clicar no SIM
        location.href = "https://music.youtube.com/watch?v=izGwDsrQ1eQ";
    }

    function desvia(btn) {
        // btn declarado na função
        btn.style.position = 'absolute';
        btn.style.bottom = geraPosicao(20, 70);
        btn.style.left = geraPosicao(20, 70);
        console.log('opa, desviei...');
    }

    function geraPosicao(min, max) {
        return (Math.random() * (max - min) + min) + "%";
    }
function dispararAlerta() {
          Swal.fire({
            title: 'Surpresa!',
              html: `

                <img src="Hypostomus-Francisci.jfif" style="border-radius: 50%; width: 200px; height: 200px;">

              `,
              confirmButtonText: 'Legal!'
          });
        }

