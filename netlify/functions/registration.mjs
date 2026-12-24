export default async () => {
  return Response.json({
    count: 41,
    capacity: 128,
    updated: new Date().toISOString()
  });
};
