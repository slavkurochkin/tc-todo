module.exports = async () => {
  const container = global.__POSTGRES_CONTAINER__;
  if (container) {
    console.log("Stopping Postgres container...");
    try {
      await container.stop();
      console.log("Postgres container stopped.");
    } catch (err) {
      console.error("Error stopping Postgres container:", err);
    }
  }
};
