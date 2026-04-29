import * as tripRepo from '../repositories/tripRepo.js';

export async function createTrip(userId, tripData) {
  return tripRepo.createTrip({ ...tripData, userId });
}

export async function getTrips(userId) {
  return tripRepo.getTripsByUser(userId);
}

export async function getTrip(id, userId) {
  const trip = await tripRepo.getTripById(id);
  if (!trip) {
    const error = new Error('Trip not found');
    error.status = 404;
    throw error;
  }
  if (trip.userId !== userId) {
    const error = new Error('Forbidden');
    error.status = 403;
    throw error;
  }
  return trip;
}

export async function updateTrip(id, userId, data) {
  await getTrip(id, userId);
  return tripRepo.updateTrip(id, data);
}

export async function deleteTrip(id, userId) {
  await getTrip(id, userId);
  return tripRepo.deleteTrip(id);
}