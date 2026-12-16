import app from "./app.js";
import env from "./config/env.js";
import connectDatabase from "./database/connect.js";
import seedAdmin from "./seed/seedAdmin.js";

async function bootstrap() {
  await connectDatabase();
  await seedAdmin();

  app.listen(env.PORT, () => {
    console.log(`ProTrack backend running on port ${env.PORT}`);
  });
}

bootstrap();
