import './components/counter-widget';
import './components/info-card';

const root = document.getElementById('root')!;
root.innerHTML = `
  <counter-widget></counter-widget>
  <info-card title="Active Users" value="1,284" label="this month"></info-card>
  <info-card title="Health Records" value="8,491" label="processed"></info-card>
  <info-card title="Integrations" value="12" label="connected"></info-card>
`;
