export default async () => {
  return Response.json({
    count: 27,
    capacity: 128,
    updated: new Date().toISOString()
  });
};
