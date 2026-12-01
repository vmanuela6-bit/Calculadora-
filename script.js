function calcular(operacao) {
  let valor1 = Number(document.getElementById("num1").value);
  let valor2 = Number(document.getElementById("num2").value);
  let total = 0;

  if (operacao === "+") {
    total = valor1 + valor2;
  } else if (operacao === "-") {
    total = valor1 - valor2;
  } else if (operacao === "*") {
    total = valor1 * valor2;
  } else if (operacao === "/") {
    if (valor2 === 0) {
      alert("Não é possível dividir por zero!");
      return;
    }
    total = valor1 / valor2;
  }

  document.getElementById("resultado").innerText = "Resultado: " + total;
}
