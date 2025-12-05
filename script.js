function updateClock() {
  const clock = document.getElementById('clock');
  const now = new Date();

  const vrijeme = now.toLocaleTimeString('bs-BA', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  const datum = now.toLocaleDateString('bs-BA', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  clock.textContent = `${datum} | ${vrijeme}`;
}

setInterval(updateClock, 1000);
updateClock();
// Dodavanje korisničkih ishoda
document.getElementById("ishodForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const oblast = document.getElementById("oblast").value;
    const oznaka = document.getElementById("oznaka").value.trim();
    const tekst = document.getElementById("tekst").value.trim();

    if (oblast && oznaka && tekst) {
        const body = document.getElementById("customBody");
        const row = document.createElement("tr");

        row.innerHTML = `
          <td>${oblast}</td>
          <td>${oznaka}</td>
          <td>${tekst}</td>
        `;

        body.appendChild(row);
        this.reset();
    }
});
const { jsPDF } = window.jspdf;

function generisiIshod() {
  const aktivnost = document.getElementById("aktivnost").value.trim() || "koristi digitalni alat";
  const cilj = document.getElementById("cilj").value.trim() || "razvija digitalnu pismenost";
  const kontekst = document.getElementById("kontekst").value.trim() || "u kontekstu informatičke nastave";

  const ishod = `Učenik ${aktivnost} kako bi ${cilj}, koristeći ${kontekst}.`;
  document.getElementById("generisaniIshod").value = ishod;
}

function generisiPDFIzGenerisanog() {
  const tekst = document.getElementById("generisaniIshod").value.trim();
  if (!tekst) {
    alert("⚠ Prvo generiši ishod prije nego što ga izvezeš.");
    return;
  }

  const doc = new window.jspdf.jsPDF();

  // 📌 Zaglavlje
  const nazivRadionice = "📘 Radionica: IKT u obrazovanju";
  const voditelj = "👤 Voditelj: Mr. sci Elvir Čajić";
  const datum = new Date().toLocaleDateString("sr-Latn-BA", {
    day: 'numeric', month: 'long', year: 'numeric'
  });

  doc.setFont("times", "bold");
  doc.setFontSize(16);
  doc.text(nazivRadionice, 10, 15);

  doc.setFontSize(12);
  doc.setFont("times", "normal");
  doc.text(voditelj, 10, 22);
  doc.text(`📅 Datum: ${datum}`, 10, 29);

  // 📘 Naslov
  doc.setFontSize(14);
  doc.setFont("times", "bold");
  doc.text("Generisani ishodi", 10, 40);

  // 📜 Formatiranje sadržaja
  const ishodi = tekst.split(/\n+/); // svaki red = jedan ishod
  let y = 50;
  doc.setFont("times", "italic");
  doc.setFontSize(12);

  ishodi.forEach((ishod, index) => {
    const redniBroj = `${index + 1}. `;
    const textLines = doc.splitTextToSize(redniBroj + ishod, 180); // Automatski prelom
    if (y + textLines.length * 8 > 280) {
      doc.addPage();
      y = 20;
    }
    doc.text(textLines, 10, y);
    y += textLines.length * 8 + 4;
  });

  doc.save("Generisani-ishodi.pdf");
}
function izveziOznacene() {
  const checkboxes = document.querySelectorAll('.checkbox-plan:checked');
  if (checkboxes.length === 0) {
    alert("Označi barem jedan razred.");
    return;
  }

  checkboxes.forEach(cb => {
    const razred = cb.value;
    const section = document.querySelector(`section[data-razred="${razred}"]`);
    if (section) {
      html2pdf().from(section).set({
        margin: 0.5,
        filename: `Godišnji-plan-razred-${razred}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
      }).save();
    } else {
      console.warn("Nije pronađena sekcija za razred: " + razred);
    }
  });
}

function izveziSve() {
  const allSections = document.querySelectorAll('section[data-razred]');
  if (allSections.length === 0) {
    alert("Nema planova za izvoz.");
    return;
  }

  const wrapper = document.createElement('div');
  allSections.forEach(section => wrapper.appendChild(section.cloneNode(true)));

  html2pdf().from(wrapper).set({
    margin: 0.5,
    filename: 'Svi-godisnji-planovi.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
  }).save();
}
</script>
