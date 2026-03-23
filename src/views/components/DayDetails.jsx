/* eslint-disable react/prop-types */
import SunsetIcon from '../../assets/icons/icons8-sunset-50.png';
import SunriseIcon from '../../assets/icons/icons8-sunrise-50.png';
import { TimeConverter } from '../../utils/TimeConverter';

export const DayDetails = ({sunrise, sunset, timezone}) => {
  return (
    <div style={{ 
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-evenly',
      padding: '2vh',
      color: '#333'
      }} >
      <h2 style={{color: '#007BFF'}}>Day Details</h2> 
      <hr style={{border: '1px solid black'}}/>
        <div style={{display: 'flex', flexDirection: 'row', alignItems: 'center'}}>
          <img src={SunriseIcon} alt="sunrise" style={{width: '4vh', height: '4vh', margin: '2vh'}} />
          <div>Sun rises: 
            {sunrise ? 
              <div>
                {TimeConverter(sunrise, timezone).substring(11, 16)}
              </div>
              :
              ""
            }
          </div>
        </div> 
        
        <div style={{display: 'flex', flexDirection: 'row', alignItems: 'center'}}>
          <img src={SunsetIcon} alt="sunset" style={{width: '4vh', height: '4vh', margin: '2vh' }}/>
          <div>Sun sets: 
            {
          sunset ? 
            <div>
              {TimeConverter(sunset, timezone).substring(11, 16)}
            </div>
                :
              ""
            }
          </div>
        </div> 
    </div>
  )
}