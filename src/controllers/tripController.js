import {
  createTrip as createTripService,
  getTrips as getTripsService,
  getTrip as getTripService,
  updateTrip as updateTripService,
  deleteTrip as deleteTripService
} from '../services/tripService.js';

export async function createTrip(req, res, next) {
  try {
    const trip = await createTripService(req.user.id, req.body);
    res.status(201).json(trip);
  } catch (error) {
    next(error);
  }
}

export async function getTrips(req, res, next) {
  try {
    const trips = await getTripsService(req.user.id);
    res.json(trips);
  } catch (error) {
    next(error);
  }
}

export async function getTrip(req, res, next) {
  try {
    const trip = await getTripService(Number(req.params.id), req.user.id);
    res.json(trip);
  } catch (error) {
    next(error);
  }
}

export async function updateTrip(req, res, next) {
  try {
    const trip = await updateTripService(Number(req.params.id), req.user.id, req.body);
    res.json(trip);
  } catch (error) {
    next(error);
  }
}

export async function deleteTrip(req, res, next) {
  try {
    const trip = await deleteTripService(Number(req.params.id), req.user.id);
    res.json(trip);
  } catch (error) {
    next(error);
  }
}