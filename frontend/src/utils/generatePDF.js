import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';

/**
 * Generates and downloads a professional PDF prediction report.
 * @param {Object} formData - The input parameters from the form.
 * @param {Object} results  - The predicted outputs from the API.
 */
export const generatePDF = async (formData, results) => {
  const doc = new jsPDF({
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 25;
  const contentWidth = pageWidth - margin * 2;
  let y = 20; // current Y cursor

  // ── Helper functions ──────────────────────────────────────────────
  const drawDivider = () => {
    doc.setDrawColor(200, 200, 200);
    doc.setLineWidth(0.3);
    doc.line(margin, y, pageWidth - margin, y);
    y += 6;
  };

  const addText = (text, fontSize = 11, style = 'normal', color = [30, 30, 30]) => {
    doc.setFontSize(fontSize);
    doc.setFont('helvetica', style);
    doc.setTextColor(...color);
    doc.text(text, margin, y);
    y += fontSize * 0.5;
  };

  const addCenteredText = (text, fontSize = 11, style = 'normal', color = [30, 30, 30]) => {
    doc.setFontSize(fontSize);
    doc.setFont('helvetica', style);
    doc.setTextColor(...color);
    doc.text(text, pageWidth / 2, y, { align: 'center' });
    y += fontSize * 0.5;
  };

  const addKeyValue = (label, value, unit = '') => {
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(60, 60, 60);
    doc.text(label, margin, y);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(20, 20, 20);
    const valueText = unit ? `${value}  ${unit}` : `${value}`;
    doc.text(valueText, margin + contentWidth, y, { align: 'right' });
    y += 7;
  };

  // ── Metadata ──────────────────────────────────────────────────────
  const now = new Date();
  const predictionId = `LPO-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${String(now.getHours()).padStart(2, '0')}${String(now.getMinutes()).padStart(2, '0')}${String(now.getSeconds()).padStart(2, '0')}`;
  const dateStr = now.toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });
  const timeStr = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  // ── HEADER ────────────────────────────────────────────────────────
  // Blue accent bar at the top
  doc.setFillColor(37, 99, 235);
  doc.rect(0, 0, pageWidth, 8, 'F');
  y = 18;

  addCenteredText('Application of AI/ML Learning Models', 13, 'bold', [30, 30, 30]);
  y += 2;
  addCenteredText('for Nanosecond Laser Process Parameter Optimization', 11, 'normal', [80, 80, 80]);
  y += 5;
  addCenteredText('PREDICTION REPORT', 14, 'bold', [37, 99, 235]);
  y += 6;

  drawDivider();

  // Prediction meta-info
  addKeyValue('Prediction ID:', predictionId);
  addKeyValue('Date:', dateStr);
  addKeyValue('Time:', timeStr);
  y += 2;

  drawDivider();

  // ── INPUT PARAMETERS ─────────────────────────────────────────────
  addText('INPUT PARAMETERS', 12, 'bold', [37, 99, 235]);
  y += 4;

  addKeyValue('Material', formData['Material']);
  addKeyValue('Laser Power', formData['Laser Power (W)'], 'W');
  addKeyValue('Pulse Frequency', formData['Pulse Frequency (Hz)'], 'Hz');
  addKeyValue('Pulse Duration', formData['Pulse Duration (ns)'], 'ns');
  addKeyValue('Scan Speed', formData['Scan Speed (mm/min)'], 'mm/min');
  addKeyValue('Hatch Spacing', formData['Hatch Spacing (µm)'], 'µm');
  addKeyValue('No. of Passes', formData['No. of Passes']);
  addKeyValue('Spot Diameter', formData['Spot Diameter (µm)'], 'µm');
  y += 2;

  drawDivider();

  // ── PREDICTED OUTPUTS ─────────────────────────────────────────────
  addText('PREDICTED OUTPUTS', 12, 'bold', [37, 99, 235]);
  y += 4;

  addKeyValue('Dimple Diameter', results['Dimple Diameter (µm)']?.toFixed(2), 'µm');
  addKeyValue('Dimple Depth', results['Dimple Depth (µm)']?.toFixed(2), 'µm');
  addKeyValue('HAZ', results['HAZ (µm)']?.toFixed(2), 'µm');
  addKeyValue('Spatter Index', results['Spatter Index']?.toFixed(3));
  addKeyValue('Surface Roughness Ra', results['Surface Roughness Ra (µm)']?.toFixed(2), 'µm');
  addKeyValue('MRR', results['MRR (mm3/min)']?.toFixed(4), 'mm³/min');
  y += 2;

  drawDivider();

  // ── FOOTER NOTE ───────────────────────────────────────────────────
  addCenteredText('Prediction generated using the', 10, 'italic', [100, 100, 100]);
  y += 1;
  addCenteredText('Gradient Boosting Regressor.', 10, 'bold', [60, 60, 60]);
  y += 6;

  // Bottom blue bar
  doc.setFillColor(37, 99, 235);
  doc.rect(0, pageHeight - 8, pageWidth, 8, 'F');

  // ── CHARTS (Continuous Flow) ────────────────────────────────────────────
  const charts = [
    { id: 'chart-bar', title: 'Predicted Outputs Bar Chart' },
    { id: 'chart-radar', title: 'Radar Chart' },
    { id: 'chart-doughnut', title: 'Input Parameter Distribution' },
    { id: 'chart-feature-importance', title: 'Feature Importance' }
  ];

  doc.addPage();
  y = 20;
  doc.setFillColor(37, 99, 235);
  doc.rect(0, 0, pageWidth, 8, 'F');
  
  addCenteredText('VISUAL ANALYTICS', 14, 'bold', [37, 99, 235]);
  y += 6;
  drawDivider();

  for (const chart of charts) {
    const el = document.getElementById(chart.id);
    if (el) {
      const canvas = await html2canvas(el, { scale: 2, useCORS: true, backgroundColor: '#ffffff' });
      const imgData = canvas.toDataURL('image/png');
      
      const chartMargin = 10;
      const imgWidth = pageWidth - chartMargin * 2;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      // Check if chart fits on current page
      if (y + imgHeight + 15 > pageHeight - 15) {
        doc.setFillColor(37, 99, 235);
        doc.rect(0, pageHeight - 8, pageWidth, 8, 'F');
        
        doc.addPage();
        y = 20;
        doc.setFillColor(37, 99, 235);
        doc.rect(0, 0, pageWidth, 8, 'F');
      }
      
      addText(chart.title, 11, 'bold', [50, 50, 50]);
      y += 2;
      doc.addImage(imgData, 'PNG', chartMargin, y, imgWidth, imgHeight);
      y += imgHeight + 12;
    }
  }

  doc.setFillColor(37, 99, 235);
  doc.rect(0, pageHeight - 8, pageWidth, 8, 'F');

  // ── Save the PDF ──────────────────────────────────────────────────
  const filename = `Laser_Prediction_Report_${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}.pdf`;
  doc.save(filename);
};
