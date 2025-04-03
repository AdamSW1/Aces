import {useEffect, useState} from 'react';
import PropTypes from 'prop-types';
import '../../styles/spinner.css';
import Wheel from './Wheel';
import num7 from '../../assets/slots/num7.webp';
import banana from '../../assets/slots/banana.webp';
import monkey from '../../assets/slots/monkeySlots.webp';
import pineapple from '../../assets/slots/pineapple.webp';
import coconut from '../../assets/slots/coconut.webp';
import bird from '../../assets/slots/bird.webp';

const images = [num7, banana, monkey, pineapple, coconut, bird];

/**
 * handles the spinning of the slot machine
 * @param {boolean} spin used to call the useEffect
 * @param {Function} onStop function to handle stop of slot machine
 * @param {boolean} started determines if slot machine started
 * @returns 
 */
const Spinner = ({ spin, onStop, started }) => {
  /**
   * Generates a 3x3 grid of random images for the spinner
   *
   * @returns {string[][]} A 2D array (3x3) with a random image on each element
   */
  const generateWheels = () => [
    Array(3).fill(null).map(randomImage),
    Array(3).fill(null).map(randomImage),
    Array(3).fill(null).map(randomImage),
  ];

  /**
   * Selects a random image from the {images} array
   *
   * @returns {string} A randomly chosen image URL or file path from the {images} array
   */
  const randomImage = () => images[Math.floor(Math.random() * images.length)];
  const [wheels, setWheels] = useState(generateWheels());
 
  useEffect(() => {
    let interval;

    if (spin) {
      interval = setInterval(() => setWheels(generateWheels()), 100);
    } else {
      if(started){
        clearInterval(interval);
        onStop(wheels.flat());
      }
      
    }

    return () => clearInterval(interval);
  }, [spin]);
  return (
    <div className='wheels-container'>
      {wheels.map((row, rowIndex) => (
        <div className='row' key={rowIndex}>
          {row.map((wheel, id) => (
            <Wheel key={`${rowIndex}_${id}`} image={wheel} />
          ))}
        </div>
      ))}
    </div>
  );
};

Spinner.propTypes = {
  spin: PropTypes.bool.isRequired,
  onStop: PropTypes.func.isRequired,
};

export default Spinner;