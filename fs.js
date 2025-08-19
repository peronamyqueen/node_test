const { readFile, writeFile } = require("fs").promises;

const start = async () => {
  try {
    console.log("start");

    const first = await readFile("./data.txt", "utf8");

    await writeFile("./result-async.txt", `Here is the result: ${first}`);
    console.log("done with this task");
    console.log("starting next task");
  } catch (err) {
    console.error(err);
  }
};

start();
