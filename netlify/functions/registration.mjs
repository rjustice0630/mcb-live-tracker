export default async () => {
  return Response.json({
    count: 33,
    capacity: 128,
    updated: new Date().toISOString()
  });
};
