const lista = document.getElementById('lista');
const postit = document.getElementById('postit');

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
    li.append(hora, texto);
    lista.append(li);
  }
  const skin = await window.api.getSkin();
  const largura = await window.api.miniLargura();
  postit.style.width = `${largura}px`;
  applySkin(postit, skin, { width: largura, pad: 4 });
  // a janela acompanha a altura do papel
  requestAnimationFrame(() => {
    window.api.miniAltura(Math.ceil(postit.getBoundingClientRect().height) + 4);
  });
}

document.getElementById('fechar').onclick = () => window.api.miniFechar();
window.api.onTasksChanged(desenhar);
window.api.onSkinChanged(desenhar);
desenhar();
