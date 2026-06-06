import React, { Component } from 'react';

class Clock extends Component {
  constructor(props) {
    super(props);
    this.state = {
      time: new Date()
    };
  }

  componentDidMount() {
    
    this.timerID = setInterval(() => {
      this.setState({ time: new Date() });
    }, 1000);
  }

  componentWillUnmount() {
   
    clearInterval(this.timerID);
  }

  
  getTimeInTimezone = (date, timezone) => {
    if (!timezone) return date;
    
    const match = timezone.match(/([+-])(\d{1,2}):?(\d{2})?/);
    if (!match) return date;
    
    const sign = match[1] === '+' ? 1 : -1;
    const hours = parseInt(match[2], 10);
    const minutes = parseInt(match[3] || '0', 10);
    const offsetMinutes = sign * (hours * 60 + minutes);
    
    const utc = date.getTime() + (date.getTimezoneOffset() * 60000);
    return new Date(utc + (offsetMinutes * 60000));
  };

  formatTime = (date, format) => {
    let hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();
    
    const pad = (num) => String(num).padStart(2, '0');
    
    if (format === '12') {
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12 || 12; 
      return `${pad(hours)}:${pad(minutes)}:${pad(seconds)} ${ampm}`;
    }
    
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  };

  render() {
    const { format = '24', timezone = null } = this.props;
    const { time } = this.state;
    
    const displayTime = timezone 
      ? this.getTimeInTimezone(time, timezone)
      : time;
    
    const formattedTime = this.formatTime(displayTime, format);
    
    let zoneLabel = '';
    if (timezone) {
      zoneLabel = timezone.startsWith('+') ? `UTC${timezone}` : `UTC${timezone}`;
    } else {
      zoneLabel = 'Local';
    }
    
    return (
      <div style={{ 
        fontFamily: 'monospace', 
        fontSize: '2rem', 
        fontWeight: 'bold',
        padding: '20px',
        background: '#1e1e2e',
        color: '#89b4fa',
        borderRadius: '12px',
        display: 'inline-block',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
      }}>
        <div>{formattedTime}</div>
        <div style={{ fontSize: '0.8rem', color: '#a6adc8', marginTop: '8px' }}>
          {zoneLabel} • {format === '12' ? '12-hour' : '24-hour'} format
        </div>
      </div>
    );
  }
}

export default Clock;