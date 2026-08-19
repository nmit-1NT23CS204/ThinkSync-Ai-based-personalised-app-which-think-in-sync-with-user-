export const getContextSignals = (req) => {
  const now = new Date();
  
  // 1. Temporal context
  let timeOfDay = 'evening';
  const hours = now.getHours();
  if (hours >= 5 && hours < 12) timeOfDay = 'morning';
  else if (hours >= 12 && hours < 17) timeOfDay = 'afternoon';
  else if (hours >= 17 && hours < 21) timeOfDay = 'evening';
  else timeOfDay = 'night';

  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const dayOfWeek = days[now.getDay()];
  const isWeekend = now.getDay() === 0 || now.getDay() === 6;

  // Custom client headers override
  const clientTimeOfDay = req.headers['x-time-of-day'];
  const clientDeviceType = req.headers['x-device-type'];
  const clientLocation = req.headers['x-user-location'];

  return {
    temporal: {
      timestamp: now.getTime(),
      timeOfDay: clientTimeOfDay || timeOfDay,
      dayOfWeek,
      isWeekend
    },
    device: {
      type: clientDeviceType || req.headers['user-agent']?.includes('Mobi') ? 'mobile' : 'desktop',
      os: req.headers['user-agent']?.includes('Windows') ? 'Windows' : 
          req.headers['user-agent']?.includes('Mac') ? 'Mac' : 
          req.headers['user-agent']?.includes('Android') ? 'Android' : 
          req.headers['user-agent']?.includes('iPhone') ? 'iOS' : 'Unknown'
    },
    location: {
      city: clientLocation?.split(',')[0]?.trim() || 'Bengaluru',
      country: clientLocation?.split(',')[1]?.trim() || 'India',
      timezone: req.headers['x-user-timezone'] || 'Asia/Kolkata'
    },
    session: {
      intent: req.headers['x-session-intent'] || 'browse'
    }
  };
};

export default getContextSignals;
