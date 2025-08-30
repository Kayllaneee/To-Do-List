function adicionarTarefa() {
  let input = document.getElementById("tarefa");
  let lista = document.getElementById("lista");

  if (input.value.trim() !== "") {
    let li = document.createElement("li");
    li.textContent = input.value;

    li.onclick = function() {
      li.remove();
    };

    lista.appendChild(li);
    input.value = "";
  }
}
