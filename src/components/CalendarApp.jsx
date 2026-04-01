import { GoChevronLeft, GoChevronRight } from "react-icons/go";
import { FaTrashAlt } from "react-icons/fa";
import { RiEdit2Line } from "react-icons/ri";
import { IoClose } from "react-icons/io5";

function CalendarApp() {
    const daysOfWeek = [];
  return (
    <div className="calendar-app">
      <div className="calendar">
        <h1 className="heading">Calendar</h1>
        <div className="navigate-date">
          <h2 className="month">April,</h2>
          <h2 className="year">2026</h2>
          <div className="buttons">
            <GoChevronLeft className="icon" />
            <GoChevronRight className="icon" />
          </div>
        </div>
        <div className="weekdays">
          <span className="">Sun</span>
          <span className="">Mon</span>
          <span className="">Tue</span>
          <span className="">Wed</span>
          <span className="">Thu</span>
          <span className="">Fri</span>
          <span className="">Sat</span>
        </div>
        <div className="days">
          <span>1</span>
          <span>2</span>
          <span>3</span>
          <span>4</span>
          <span>5</span>
          <span>6</span>
          <span>7</span>
          <span>8</span>
          <span>9</span>
          <span>10</span>
          <span>1</span>
          <span>2</span>
          <span>3</span>
          <span>4</span>
          <span>5</span>
          <span>6</span>
          <span>7</span>
          <span>8</span>
          <span>9</span>
          <span>10</span><span>1</span>
          <span>2</span>
          <span className="current-day">3</span>
          <span>4</span>
          <span>5</span>
          <span>6</span>
          <span>7</span>
          <span>8</span>
          <span>9</span>
          <span>10</span>
          <span>1</span>
        </div>
      </div>
      <div className="events">
        <div className="event-popup">
          <div className="time-input">
            <div className="event-popup-time">Time</div>
            <input
              type="number"
              name="hours"
              min={0}
              max={24}
              className="hours"
            />
            <input
              type="number"
              name="minutes"
              min={0}
              max={60}
              className="minutes"
            />
          </div>
          <textarea name="" placeholder="Enter Event Text" id=""></textarea>
          <button className="event-popup-btn">Add Event</button>
          <button className="close-event-popup"><IoClose color="#fff" size={18}/></button>
        </div>
        <div className="event">
          <div className="event-date-wrapper">
            <div className="event-date">April 1, 2026</div>
            <div className="event-time">10:00</div>
          </div>
          <div className="event-text">Meeting with doe</div>
          <div className="event-buttons">
            
            <button className="buttonIcon"><RiEdit2Line color="#fff" /></button>
            <button className="buttonIcon"><FaTrashAlt color="#fff"/></button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CalendarApp;
