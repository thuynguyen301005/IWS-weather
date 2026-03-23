/* eslint-disable react/prop-types */
import LocationIcon from '../../assets/icons/icons8-location-50.png';
import { TimeConverter } from '../../utils/TimeConverter';

const LocationContainter = ({ address, lat, lon, timeUnix, timezone}) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        padding: '2vh',
        color: '#333'
      }}>
        <h2 style={{color: '#007BFF'}}>Location Details</h2>
        <hr style={{border: '1px solid black'}}/>
        <div style={{display: 'flex', flexDirection: 'row', alignItems: 'center'}}>
          <img src={LocationIcon} alt="location" style={{width: '2.5vh', height: '2.5vh', marginRight: '1vh'}} />
          <div>{address}</div>
        </div>
        <ul>
          <li>{TimeConverter(timeUnix, timezone).substring(11, 16)}</li>
          <li>Latitude: {lat}</li>
          <li>Longitude: {lon}</li>
        </ul>
    </div>
  )
}

export default LocationContainter