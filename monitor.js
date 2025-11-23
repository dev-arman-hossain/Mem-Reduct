import os from "node:os";

function monitor() {
  const oldCpus = os.cpus();

  setTimeout(() => {
    const newCpus = os.cpus();
    const usage = newCpus.map((cpu, i) => {
      return {
        core: i,
        usage: calculateCpu(oldCpus[i], newCpus[i]) + "%",
      };
    });
    console.clear();
    console.log("CPU Usage:", usage);

    const usedMemory = (os.totalmem() - os.freemem()) / (1024 * 1024 * 1024);
    const totalMemory = os.totalmem() / (1024 * 1024 * 1024);
    console.log(
      `Memory used: ${usedMemory.toFixed(2)} GB / ${totalMemory.toFixed(2)} GB `
    );
  }, 1000);
}

function calculateCpu(oldCpu, newCpus) {
  const oldTotal = Object.values(oldCpu.times).reduce((a, b) => a + b);
  const newTotal = Object.values(newCpus.times).reduce((a, b) => a + b);

  const idle = newCpus.times.idle - oldCpu.times.idle;
  const total = newTotal - oldTotal;
  const used = total - idle;

  return ((100 * used) / total).toFixed(2);
}

setInterval(monitor, 1000);
