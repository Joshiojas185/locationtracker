
function onPositionReceived(position){
    console.log(position);
}

function locationNotReceived(positionError){
    console.log(positionError);
}
if(navigator.geolocation){
    // navigator.geolocation.getCurrentPosition(onPositionReceived,locationNotReceived,{timeout:5000}); 
    navigator.geolocation.watchPosition(onPositionReceived,locationNotReceived,{timeout:5000});  
}