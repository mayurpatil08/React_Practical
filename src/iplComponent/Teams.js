import TeamCard from '../Component/TeamCard';

function Teams() {

  const teams = [
    {
      id: "csk",
      name: "Chennai Super Kings",
      captain: "MS Dhoni",
      titles: 5,
      logo: "https://documents.iplt20.com/ipl/CSK/logos/Logooutline/CSKoutline.png"
    },
    {
      id: "mi",
      name: "Mumbai Indians",
      captain: "Hardik Pandya",
      titles: 5,
      logo: "https://documents.iplt20.com/ipl/MI/logos/Logooutline/MIoutline.png"
    },
    {
      id: "rcb",
      name: "Royal Challengers Bangalore",
      captain: "Faf du Plessis",
      titles: 0,
      logo: "https://documents.iplt20.com/ipl/RCB/logos/Logooutline/RCBoutline.png"
    }
  ];

  return (
    <div className="container mt-4">
      <h2 className="mb-4">IPL Teams</h2>

      <div className="row">
        {teams.map((team) => (
          <TeamCard key={team.id} team={team} />
        ))}
      </div>
    </div>
  );
}

export default Teams;