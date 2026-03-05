import { Link } from "react-router-dom";

function TeamCard({ team }) {
  return (
    <div className="col-md-4 mb-4">
      <div className="card shadow">
        <img 
          src={team.logo} 
          className="card-img-top" 
          alt={team.name}
          style={{ height: "200px", objectFit: "contain" }}
        />

        <div className="card-body">
          <h5 className="card-title">{team.name}</h5>
          <p className="card-text">
            <strong>Captain:</strong> {team.captain} <br />
            <strong>Titles:</strong> {team.titles}
          </p>

          <Link 
            to={`/teams/${team.id}`} 
            className="btn btn-primary"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}

export default TeamCard;