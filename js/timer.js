'use strict';

(function () {
  const timer = document.getElementById('timer');

  if (!timer) {
    return;
  }

  const hoursElement = document.getElementById('timer-hours');
  const minutesElement = document.getElementById('timer-minutes');
  const secondsElement = document.getElementById('timer-seconds');

  if (!hoursElement || !minutesElement || !secondsElement) {
    return;
  }

  const deadline = new Date();
  deadline.setDate(deadline.getDate() + 1);
  deadline.setHours(0, 0, 0, 0);

  const addZero = (value) => String(value).padStart(2, '0');

  const getTimeRemaining = (endTime) => {
    const total = Date.parse(endTime) - Date.parse(new Date());

    if (total <= 0) {
      return {
        total: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
      };
    }

    const seconds = Math.floor((total / 1000) % 60);
    const minutes = Math.floor((total / 1000 / 60) % 60);
    const hours = Math.floor((total / 1000 / 60 / 60) % 24);

    return {
      total,
      hours,
      minutes,
      seconds,
    };
  };

  let timerId = null;

  const updateClock = () => {
    console.log('updateClock');

    const time = getTimeRemaining(deadline);

    hoursElement.textContent = addZero(time.hours);
    minutesElement.textContent = addZero(time.minutes);
    secondsElement.textContent = addZero(time.seconds);

    if (time.total <= 0 && timerId !== null) {
      clearInterval(timerId);
    }
  };

  timerId = setInterval(updateClock, 1000);
  updateClock();
}());
