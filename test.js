const now = new Date().toLocaleTimeString()
console.log(now);

//output : 1:59:17 am

function setPattern(now){
    const arr = now.split(":");
    const meridian = now.substring(now.length-2).toUpperCase();
    console.log(meridian)
    console.log(arr);
    const time = `- ${arr[0]}:${arr[1]} ${meridian}-`
    return time;
}
 console.log(setPattern(now))