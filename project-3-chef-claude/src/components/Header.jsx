import ChefIcon from '../assets/chef-claude-icon.png';

function Header() {
  return (
    <header className='header'>
      <img className="header-icon" src={ChefIcon} alt="Chef Icon"></img>
      <h1>Chef Claude</h1>
    </header>
  );
}

export default Header;