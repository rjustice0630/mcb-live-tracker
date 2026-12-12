export default async () => {
  return Response.json({
    count: 26,
    capacity: 128,
    updated: new Date().toISOString()
  });
};
