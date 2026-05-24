'use strict';

(function () {
  const greetingElement = document.getElementById('greeting');
  const dayElement = document.getElementById('day');
  const timeElement = document.getElementById('time');
  const daysLeftElement = document.getElementById('days-left');
  if (!greetingElement || !dayElement || !timeElement || !daysLeftElement) {return;}
  const addZero = (value) => String(value).padStart(2, '0');
  const capitalize = (value) => value.charAt(0).toUpperCase() + value.slice(1);
  const getGreeting = (hours) => {
    if (hours >= 6 && hours < 12) {
      return 'Доброе утро';
    }
    if (hours >= 12 && hours < 18) {
      return 'Добрый день';
    }
    if (hours >= 18 && hours < 24) {
      return 'Добрый вечер';
    }
    return 'Доброй ночи';
  };
  const getCurrentDay = (date) => {
    const day = date.toLocaleDateString('ru-RU', { weekday: 'long' });
    return capitalize(day);
  };
  const getCurrentTime = (date) => {
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();
    const period = hours >= 12 ? 'PM' : 'AM';
    const hours12 = hours % 12 || 12;
    return `${addZero(hours12)}:${addZero(minutes)}:${addZero(seconds)} ${period}`;
  };
  const getDaysBeforeNewYear = (date) => {
    const today = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const nextNewYear = new Date(date.getFullYear() + 1, 0, 1);
    const millisecondsInDay = 1000 * 60 * 60 * 24;
    return Math.ceil((nextNewYear - today) / millisecondsInDay);
  };
  const getDaysWord = (days) => {
    const lastTwoDigits = days % 100;
    const lastDigit = days % 10;
    if (lastTwoDigits >= 11 && lastTwoDigits <= 14) {
      return 'дней';
    }
    if (lastDigit === 1) {
      return 'день';
    }
    if (lastDigit >= 2 && lastDigit <= 4) {
      return 'дня';
    }
    return 'дней';
  };
  const updateDateInfo = () => {
    const now = new Date();
    const daysLeft = getDaysBeforeNewYear(now);
    greetingElement.textContent = getGreeting(now.getHours());
    dayElement.textContent = getCurrentDay(now);
    timeElement.textContent = getCurrentTime(now);
    daysLeftElement.textContent = `${daysLeft} ${getDaysWord(daysLeft)}`;
  };
  updateDateInfo();
  setInterval(updateDateInfo, 1000);
}());
