
import { useNavigate } from 'react-router';
import './CopyDisk.css';
import Player from '../../components/player/Player';
import FolderSelector from '../../components/folder-selector/FolderSelector';

const test = new Array(100).fill(1, 0, 99);

const CopyDisk: React.FC = () => {

  const navigate = useNavigate();

  function handleReturnClick(): void {
    navigate('/');
  }

  return (
    <div className="copy-disk">
      <div className="header">
        <button className="return" onClick={handleReturnClick}>
          <span className="material-symbols-rounded">chevron_left</span>
          <span className="name">Regresar</span>
        </button>
        <span className="title">Copiar disco</span>
      </div>
      <div className="body">
        <div className="table-container">
          <table className="tracks">
            <thead>
              <tr>
                <th></th>
                <th>No.</th>
                <th>Nombre</th>
                <th>Artista</th>
                <th>Album</th>
                <th>Duración</th>
              </tr>
            </thead>
            <tbody>
              {
                test.map((value, index: number) => (
                  <tr key={index}>
                    <td>
                      <input type="checkbox" defaultChecked={true} />
                    </td>
                    <td>{index + 1}</td>
                    <td>Algo bien bonito</td>
                    <td>Alguien importante</td>
                    <td>Album desconocido</td>
                    <td>3:55</td>
                  </tr>
                ))
              }
            </tbody>
          </table>
        </div>
        <FolderSelector />
        <Player />
      </div>
      <div className="footer">
        <button className="secondary">Cancelar</button>
        <button className="primary">Aceptar</button>
      </div>
    </div>
  );
}

export default CopyDisk;
