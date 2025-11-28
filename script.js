async function gerarPDF() {
  const { jsPDF } = window.jspdf;

  const nome = document.getElementById("nome").value;
  const total = Number(document.getElementById("valorTotal").value);
  const pago = Number(document.getElementById("valorPago").value);
  const forma = document.getElementById("forma").value;

  if (!nome || !total || !pago) {
    alert("Preencha todos os campos!");
    return;
  }

  const restante = total - pago;
  const data = new Date().toLocaleString("pt-BR");
  const id = Math.floor(Math.random() * 90000) + 10000;

  const pdf = new jsPDF();

  pdf.setFontSize(18);
  pdf.text("Comprovante de Pagamento", 20, 20);

  pdf.setFontSize(12);
  pdf.text(`ID: ${id}`, 20, 40);
  pdf.text(`Cliente: ${nome}`, 20, 50);
  pdf.text(`Valor Total: R$ ${total.toFixed(2)}`, 20, 60);
  pdf.text(`Valor Pago Agora: R$ ${pago.toFixed(2)}`, 20, 70);
  pdf.text(`Valor Restante: R$ ${restante.toFixed(2)}`, 20, 80);
  pdf.text(`Forma de Pagamento: ${forma}`, 20, 90);
  pdf.text(`Data/Hora: ${data}`, 20, 100);

  pdf.setFontSize(10);
  pdf.text("Obrigado pela sua preferência!", 20, 120);  

          
  pdf.save(`Comprovante_${id}.pdf`);
}
