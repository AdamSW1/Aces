import {useEffect, useState} from 'react';
import PropTypes from 'prop-types';
import '../styles/spinner.css';
import Wheel from './Wheel';
import num7 from '../assets/slots/num7.jpg';
import banana from '../assets/slots/banana.jpg';
import monkey from '../assets/slots/monkey.avif';
import pineapple from '../assets/slots/pineapple.png';
import coconut from '../assets/slots/coconut.jpg';
import bird from '../assets/slots/bird.jpg';

const images = [num7, banana, monkey, pineapple, coconut, bird];

const Spinner = ({ spin, onStop }) => {
  const [wheels, setWheels] = useState([[],[]]);

  useEffect(() => {
    setWheels(generateWheels());
  }, []);
 
  useEffect(() => {
    let interval;

    if (spin) {
      interval = setInterval(() => setWheels(generateWheels()), 100);
    } else {
      clearInterval(interval);
      onStop(wheels.flat());
    }

    return () => clearInterval(interval);
  }, [spin]);

  const generateWheels = () => [
    Array(3).fill(null).map(randomImage),
    Array(3).fill(null).map(randomImage),
    Array(3).fill(null).map(randomImage),
  ];

  const randomImage = () => images[Math.floor(Math.random() * images.length)];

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