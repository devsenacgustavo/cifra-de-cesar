function cifraCesar(texto, deslocamento) {
  let resultado = "";

  for (let i = 0; i < texto.length; i++) {
    let caractere = texto[i];

    if (/[a-zA-Z]/.test(caractere)) {
      let codigo = texto.charCodeAt(i);

      if (codigo >= 65 && codigo <= 90) {
        caractere = String.fromCharCode(
          ((codigo - 65 + deslocamento + 26) % 26) + 65,
        );
      } else if (codigo >= 97 && codigo <= 122) {
        caractere = String.fromCharCode(
          ((codigo - 97 + deslocamento + 26) % 26) + 97,
        );
      }
    }

    resultado += caractere;
  }

  return resultado;
}

function criptografar() {
  const texto = document.getElementById("texto").value;

  const chave = parseInt(document.getElementById("chave").value);

  if (!texto.trim()) {
    alert("Digite uma mensagem.");
    return;
  }

  document.getElementById("resultado").value = cifraCesar(texto, chave);
}

function descriptografar() {
  const resultadoAtual = document.getElementById("resultado").value;

  const textoOriginal = document.getElementById("texto").value;

  const texto = resultadoAtual.trim() !== "" ? resultadoAtual : textoOriginal;

  const chave = parseInt(document.getElementById("chave").value);

  if (!texto.trim()) {
    alert("Digite uma mensagem.");
    return;
  }

  document.getElementById("resultado").value = cifraCesar(texto, -chave);
}

function copiarResultado() {
  const resultado = document.getElementById("resultado");

  if (!resultado.value.trim()) {
    alert("Não há resultado para copiar.");
    return;
  }

  resultado.select();
  resultado.setSelectionRange(0, 99999);

  navigator.clipboard.writeText(resultado.value);

  alert("Resultado copiado!");
}
