export default async () => {
  return Response.json({
    count: 28,
    capacity: 128,
    updated: new Date().toISOString()
  });
};
