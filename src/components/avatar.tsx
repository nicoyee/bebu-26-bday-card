import YeePhoto from '../../public/yee.jpg';
import KaePhoto from '../../public/kae.jpeg';

function Yee() {
  return <img src={YeePhoto} alt="Yee" className="select-none w-full h-full object-cover"  />;
}

function Kae() {
  return <img src={KaePhoto} alt="Kae" className="select-none w-full h-full object-cover"  />;
}

const Avatar = { Yee, Kae };

export default Avatar;