import fs from 'fs';

async function fetchCSV() {
  try {
    const response = await fetch('https://docs.google.com/spreadsheets/d/1BSQmUTPUE0Qg7EXmSLeOfPOTqjZn9enKW6bFCN1AWuc/export?format=csv');
    const text = await response.text();
    fs.writeFileSync('menu.csv', text);
    console.log('CSV downloaded successfully.');
  } catch (error) {
    console.error('Error fetching CSV:', error);
  }
}

fetchCSV();
