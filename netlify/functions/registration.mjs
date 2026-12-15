export default async () => {
  return Response.json({
    count: 32,
    capacity: 128,
    updated: new Date().toISOString()
  });
};
