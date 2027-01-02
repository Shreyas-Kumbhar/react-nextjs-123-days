function downloadFile(callback) {
  console.log("Downloading file...");

  setTimeout(() => {
    console.log("Download completed");

    callback();
  }, 2000);
}

function processFile() {
  console.log("Processing file...");
}

downloadFile(processFile);
