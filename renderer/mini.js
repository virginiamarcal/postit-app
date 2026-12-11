const lista = document.getElementById('lista');
const gato = document.getElementById('gato');

async function desenhar() {
  const tarefas = await window.api.getToday();
  lista.innerHTML = '';
  for (const t of tarefas) {
    const li = document.createElement('li');
    const hora = document.createElement('span');
    hora.className = 'hora';
    hora.textContent = t.time || '';
    const texto = document.createElement('span');
    texto.className = 'texto';
    texto.textContent = t.text;
    const feito = document.createElement('button');
    feito.className = 'feito';
    feito.textContent = 'feito ✓';
    feito.title = 'Marcar como feito';
    feito.onclick = () => window.api.toggleDone(t.id);
    li.append(hora, texto, feito);
    lista.append(li);
  }
  const skin = await window.api.getSkin();
  if (skin) gato.src = `../assets/skins/${skin.id}/app.png`;
  // a janela acompanha o tamanho da lista
  requestAnimationFrame(() => {
    window.api.miniAltura(Math.ceil(document.body.scrollHeight));
  });
}

document.getElementById('fechar').onclick = () => window.api.miniFechar();
window.api.onTasksChanged(desenhar);
window.api.onSkinChanged(desenhar);
desenhar();
