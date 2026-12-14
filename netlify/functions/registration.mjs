export default async () => {
  return Response.json({
    count: 31,
    capacity: 128,
    updated: new Date().toISOString()
  });
};
