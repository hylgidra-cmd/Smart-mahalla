import { BrowserRouter as Router } from 'react-router-dom';
// Aniq yo'lni va .jsx kengaytmasini ko'rsatamiz:
import AppRoutes from './routes/routes.jsx';

function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}

export default App;