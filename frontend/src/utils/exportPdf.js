import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export async function exportTimetableToPDF() {
  const element = document.getElementById("ttList");

  if (!element) {
    alert("Timetable not loaded yet.");
    return;
  }

  // Scroll to top before capture
  window.scrollTo(0, 0);

  const canvas = await html2canvas(element, { scale: 2 });
  const imgData = canvas.toDataURL("image/png");

  const pdf = new jsPDF("p", "mm", "a4");
  
  const pageWidth = pdf.internal.pageSize.getWidth();
  const imgProps = pdf.getImageProperties(imgData);
  const imgHeight = (imgProps.height * pageWidth) / imgProps.width;

  pdf.addImage(imgData, "PNG", 0, 0, pageWidth, imgHeight);
  pdf.save("timetable.pdf");
}
