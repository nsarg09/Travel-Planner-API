import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function createTrip(data) {
  return prisma.trip.create({ data });
}

export async function getTripsByUser(userId) {
  return prisma.trip.findMany({
    where: { userId },
  });
}

export async function getTripById(id) {
  return prisma.trip.findUnique({
    where: { id },
  });
}

export async function updateTrip(id, data) {
  return prisma.trip.update({
    where: { id },
    data,
  });
}

export async function deleteTrip(id) {
  return prisma.trip.delete({
    where: { id },
  });
}