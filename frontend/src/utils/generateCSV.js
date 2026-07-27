export const generateCSV = (formData, results) => {
  const now = new Date();
  const predictionId = `LPO-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${String(now.getHours()).padStart(2, '0')}${String(now.getMinutes()).padStart(2, '0')}${String(now.getSeconds()).padStart(2, '0')}`;
  const timestamp = now.toISOString();

  const headers = [
    'Prediction ID',
    'Prediction Timestamp',
    'Model Name',
    'Material',
    'Laser Power (W)',
    'Pulse Frequency (Hz)',
    'Pulse Duration (ns)',
    'Scan Speed (mm/min)',
    'Hatch Spacing (µm)',
    'No. of Passes',
    'Spot Diameter (µm)',
    'Dimple Diameter (µm)',
    'Dimple Depth (µm)',
    'HAZ (µm)',
    'Spatter Index',
    'Surface Roughness Ra (µm)',
    'MRR (mm3/min)'
  ];

  const row = [
    predictionId,
    timestamp,
    'Gradient Boosting Regressor',
    formData['Material'] || '',
    formData['Laser Power (W)'] || '',
    formData['Pulse Frequency (Hz)'] || '',
    formData['Pulse Duration (ns)'] || '',
    formData['Scan Speed (mm/min)'] || '',
    formData['Hatch Spacing (µm)'] || '',
    formData['No. of Passes'] || '',
    formData['Spot Diameter (µm)'] || '',
    results['Dimple Diameter (µm)'] || '',
    results['Dimple Depth (µm)'] || '',
    results['HAZ (µm)'] || '',
    results['Spatter Index'] || '',
    results['Surface Roughness Ra (µm)'] || '',
    results['MRR (mm3/min)'] || ''
  ];

  const escapeCSV = (val) => `"${String(val).replace(/"/g, '""')}"`;

  const csvContent = [
    headers.map(escapeCSV).join(','),
    row.map(escapeCSV).join(',')
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `Laser_Prediction_${predictionId}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
