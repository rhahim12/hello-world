navigator.geolocation.watchPosition(onPositionReceived_func);

function onPositionReceived_func(position_obj) {
    console.log("Latitude: " + position_obj.coords.latitude);
    console.log("Longitude: " + position_obj.coords.longitude);
}