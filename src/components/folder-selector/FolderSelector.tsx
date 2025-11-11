import './FolderSelector.css';

const FolderSelector: React.FC = () => {
  return (
    <div className="folder-selector">
      <span className="message">Carpeta de destino</span>
      <span className="path">C:/users/nena/Desktop</span>
      <button className="secondary">Cambiar</button>
    </div>
  );
}

export default FolderSelector;
