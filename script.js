// day of the week
// date
// month
// year"
// time 23:10
const days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const Day = document.getElementById("Day");
const dateMonthYear = document.getElementById("Date_month_year");
const Time = document.getElementById("Time");

const getTime = () => {
  let now = new Date();
  return {
    day: days[now.getDay()],
    date: now.getDate(),
    month: months[now.getMonth()],
    year: now.getFullYear(),
    time: now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      // Output: "03:45 PM"
    }),
  };
};

const updatenow = () => {
  const t = getTime(); //object
  Day.innerText = t.day.toUpperCase();

  //! FORMAT: "12 April, 2026.""
  const dmy = `${t.date} ${t.month}, ${t.year}.`;
  dateMonthYear.innerText = dmy;

  // input: "03:45 PM"
  //! FORMAT: "- 13:10 -"
  Time.innerText = `- ${t.time} -`;
};

function startclock() {
  updatenow(); 
  //this first call syncs the time
  setInterval(() => {
    updatenow();
  }, 60000); //runs everysecond , but should it?
  //corrected it!
}

window.onload = ()=>{
    startclock()
}