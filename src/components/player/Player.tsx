import './Player.css';

const Player: React.FC = () => {
  return (
    <div className="player">
      <div className="progress-bar">
        <div className="bar">
          <div className="progress"></div>
          <div className="indicator"></div>
          <div className="track"></div>
        </div>
        <span className="current">0:00</span>
        <span className="duration">4:00</span>
      </div>
      <div className="controls">
        <button className="previous">
          <span className="material-symbols-rounded">skip_previous</span>
        </button>
        <button className="play">
          <span className="material-symbols-rounded">play_arrow</span>
        </button>
        <button className="next">
          <span className="material-symbols-rounded">skip_next</span>
        </button>
      </div>
    </div>
  );
}

export default Player;
