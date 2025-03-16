import '../../styles/wheel.css';
import PropTypes from 'prop-types';



const Wheel = ({ image }) => <img className='Image' src={image} alt={image} data-testid='wheel' />;

Wheel.propTypes = {
  image: PropTypes.string.isRequired
};

export default Wheel;
