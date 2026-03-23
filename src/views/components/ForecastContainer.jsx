/* eslint-disable react-prop-types */
import { useContext, useRef, useEffect } from "react";
import "../../assets/styles/ForecastContainer.css";
import { dragAndHold } from "../../services/DragAndHold";
import { getDataByDay } from "../../services/GatherWeatherInfo";
import { WeatherContext } from "../context/WeatherContext";
import ForecastDayDetails from "./ForecastDayDetails";
import icon from '../../assets/icons/calendar_day_month_date_year_schedule_icon_175594.png';

export const ForecastContainer = ({ weatherArr, timezone, unit, windUnit }) => {
    const allDaysData = getDataByDay(weatherArr, timezone);
    // Lấy 5 ngày tiếp theo (bỏ qua ngày hiện tại)
    const next5Days = allDaysData.slice(1, 6); // SỬA: từ 1 đến 6 để lấy 5 ngày
   
    const sliderRef = useRef(null);
    const { selectedDay, setSelectedDay } = useContext(WeatherContext);

    useEffect(() => {
        if (sliderRef.current) {
            dragAndHold(sliderRef.current);
        }
    }, []);

    // Hàm lấy ngày hiện tại
    const getCurrentDate = () => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return today;
    };

    // Format ngày từ index (0 = tomorrow, 1 = day after, 2-4 = next days)
    const formatDateFromIndex = (index) => {
        const today = getCurrentDate();
        const futureDate = new Date(today);
        futureDate.setDate(today.getDate() + index + 1); // +1 vì bỏ qua hôm nay
       
        const day = futureDate.getDate();
        const month = futureDate.toLocaleString('default', { month: 'short' });
        return `${day} ${month}`;
    };

    // Lấy thứ từ index
    const getDayOfWeekFromIndex = (index) => {
        const today = getCurrentDate();
        const futureDate = new Date(today);
        futureDate.setDate(today.getDate() + index + 1);
       
        return futureDate.toLocaleString('default', { weekday: 'short' });
    };

    return (
        <div className='forecast-container'>
            <div className="forecast-header">
                <img src={icon} alt="forecast icon" className="forecast-icon" />
                <h3>5-Day Forecast</h3> {/* Đổi từ "Next 3 days" thành "5-Day Forecast" */}
            </div>
            <div className='forecast-vertical' ref={sliderRef}>
                {next5Days.map((item, index) => {
                    // Tính nhiệt độ cao nhất và thấp nhất
                    const maxTemp = Math.max(...item.temperatures);
                    const minTemp = Math.min(...item.temperatures);
                   
                    // Lấy icon
                    const weatherIcon = item.icons[Math.floor(item.icons.length / 2)];
                    const iconUrl = `http://openweathermap.org/img/wn/${weatherIcon}.png`;
                   
                    // Format ngày dựa vào index
                    const displayDate = index === 0 ? 'Tomorrow' : formatDateFromIndex(index);
                    const dayOfWeek = getDayOfWeekFromIndex(index);
                   
                    return (
                        <div
                            key={index}
                            className="vertical-weather-card"
                            onClick={() => setSelectedDay(item)}
                        >
                            <div className="vertical-card-left">
                                <div className={`vertical-card-date ${index === 0 ? 'tomorrow' : ''}`}>
                                    {displayDate}
                                </div>
                                <div className="vertical-card-day">
                                    {dayOfWeek}
                                </div>
                            </div>
                           
                            <div className="vertical-card-center">
                                <img src={iconUrl} alt="weather" className="vertical-card-icon" />
                            </div>
                           
                            <div className="vertical-card-right">
                                <div className="vertical-card-temp">
                                    <span className="temp-max">{Math.round(maxTemp)}°</span>
                                    <span className="temp-min">/{Math.round(minTemp)}°</span>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {selectedDay && (
                <ForecastDayDetails
                    selectedDay={selectedDay}
                    setSelectedDay={setSelectedDay}
                    unit={unit}
                    windUnit={windUnit}
                />
            )}
        </div>
    );
};