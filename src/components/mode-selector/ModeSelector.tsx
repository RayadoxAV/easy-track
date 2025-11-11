import { useNavigate } from 'react-router';
import './ModeSelector.css';

interface ModeSelectorProps {
  icon: string;
  title: string;
  link: string;
}

const ModeSelector: React.FC<ModeSelectorProps> = ({ icon, title, link }) => {
  const navigate = useNavigate();

  function handleClick(): void {
    navigate('/copy-disk');
  }

  return (
    <button className="mode-selector" onClick={handleClick}>
      <span className="material-symbols-rounded">{icon}</span>
      <span className="title">{title}</span>
    </button>
  );
}

export default ModeSelector;