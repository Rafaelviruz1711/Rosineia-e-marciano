(() => {
  const button = document.getElementById('sendToCouple');
  const message = document.getElementById('albumStatus');
  const again = document.getElementById('again');
  const endpoint = window.CASAMENTO.envioDrive;
  if (!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(endpoint)) return;
  button.hidden = false;
  let photo = null;
  let requestId = '';

  again.addEventListener('click', () => {
    photo = null;
    message.textContent = '';
    button.disabled = false;
  });

  button.addEventListener('click', async () => {
    if (!blob || button.disabled) return;
    if (blob !== photo) {
      photo = blob;
      requestId = crypto.randomUUID();
    }
    if (photo.size > 4.5 * 1024 * 1024) {
      message.textContent = 'Esta foto é grande demais para enviar. Você pode salvá-la no celular.';
      return;
    }
    button.disabled = true;
    again.disabled = true;
    message.textContent = 'Enviando foto aos noivos…';
    try {
      const jpeg = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result.split(',')[1]);
        reader.onerror = reject;
        reader.readAsDataURL(photo);
      });
      await send(jpeg, requestId);
      message.textContent = 'Foto enviada aos noivos!';
    } catch {
      message.textContent = 'Não foi possível confirmar o envio. Tente novamente ou salve a foto no celular.';
      button.disabled = false;
    } finally {
      again.disabled = false;
    }
  });

  function send(jpeg, id) {
    return new Promise((resolve, reject) => {
      const frame = document.createElement('iframe');
      frame.name = 'upload-' + id;
      frame.title = 'Envio da foto aos noivos';
      frame.hidden = true;
      const form = document.createElement('form');
      form.hidden = true;
      form.method = 'POST';
      form.action = endpoint;
      form.target = frame.name;
      for (const [name, value] of Object.entries({ requestId: id, jpeg })) {
        const field = document.createElement('input');
        field.type = 'hidden';
        field.name = name;
        field.value = value;
        form.append(field);
      }
      const finish = (ok) => {
        clearTimeout(timer);
        window.removeEventListener('message', onReply);
        form.remove();
        frame.remove();
        if (ok) resolve();
        else reject(new Error('Envio sem confirmação'));
      };
      const onReply = ({ origin, data }) => {
        if (!/^https:\/\/(?:script\.google\.com|(?:[\w-]+\.)?googleusercontent\.com)$/.test(origin)) return;
        if (data?.type === 'casamento-drive' && data.requestId === id) finish(data.ok === true);
      };
      const timer = setTimeout(() => finish(false), 45000);
      window.addEventListener('message', onReply);
      try {
        document.body.append(frame, form);
        form.submit();
      } catch {
        finish(false);
      }
    });
  }
})();
