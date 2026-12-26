export const workshopLocation = {
  latitude: -6.23235218876295,
  longitude: 106.89822566697417,
};

const coordinates = `${workshopLocation.latitude},${workshopLocation.longitude}`;
export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(coordinates)}`;
export const workshopDirectionsHref = "https://maps.app.goo.gl/5QSPuskhZpwdpxrX7";
