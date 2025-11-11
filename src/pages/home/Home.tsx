import ModeSelector from '../../components/mode-selector/ModeSelector';

import './Home.css';

const Home: React.FC = () => {
  return (
    <div className="home">
      <ModeSelector icon="album" title="Copiar disco" link="" />
      <ModeSelector icon="mic_external_on" title="Evento" link="" />
    </div>
  );
}

export default Home;
