function Header(){
    const now = new Date();

const months = [
  "January", "February", "March", "April",
  "May", "June", "July", "August",
  "September", "October", "November", "December"
];

const currentDate = `${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
    return(
  <div className="two">
    
    <h1>🌤️Weather<span className="one">RADAR</span></h1><p className="three">📅{currentDate}</p>
    </div>
    )
}

export default Header