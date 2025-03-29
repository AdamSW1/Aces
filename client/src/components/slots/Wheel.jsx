import '../../styles/wheel.css';
import PropTypes from 'prop-types';


/**
 * A single wheel component that displays an image
 *
 * @param {Object} props - The component props
 * @param {string} props.image - The image URL to display in the wheel
 * @returns {React.JSX.Element} A rendered image component
 */
const Wheel = ({ image }) => <img className='Image' src={image} alt={image} data-testid='wheel' />;

Wheel.propTypes = {
  image: PropTypes.string.isRequired
};

export default Wheel;
