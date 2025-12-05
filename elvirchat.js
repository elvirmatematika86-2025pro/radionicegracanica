function sendMessage() {
  const input = document.getElementById('user-input');
  const box = document.getElementById('chat-box');
  const text = input.value.trim();
  if (!text) return;

  box.innerHTML += `<p><strong>Vi:</strong> ${text}</p>`;
  input.value = '';

  setTimeout(() => {
    const response = getResponse(text.toLowerCase());
    box.innerHTML += `<p><strong>ElvirChat AI:</strong> ${response}</p>`;
    box.scrollTop = box.scrollHeight;
  }, 500);
}

function getResponse(message) {
  if (message.includes("priprema")) return "Da biste napravili nastavnu pripremu, definišite: temu, ishod, aktivnosti, metode i evaluaciju.";
  if (message.includes("ishod")) return "Ishod treba početi glagolom: 'Učenik analizira...', 'Učenik objašnjava...', 'Učenik primjenjuje...'";
  if (message.includes("ai") || message.includes("umjetna inteligencija")) return "AI vam može pomoći da generišete materijale, kvizove, evaluaciju i diferencirane zadatke.";
  if (message.includes("pozdrav")) return "Pozdrav! Spreman sam da vam pomognem s nastavnim sadržajem.";
  return "Pokušajte sa: 'priprema časa', 'ishodi', 'AI u nastavi'.";
}
